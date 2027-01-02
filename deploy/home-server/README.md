# Deploy home server (`tabebuya`)

Situs statis ini berjalan di server rumah (`ssh tabebuya`), disajikan container `hzr-web` di network Docker `app_hzr`, lalu diekspos lewat **Cloudflare Tunnel** yang sama dengan FORSETTI dan PayManeSayMane.

## Topologi

```text
internet
  └─ https://profile.hzr.web.id      (Cloudflare edge, HTTPS otomatis)
       └─ Cloudflare Tunnel "tabebuya" (cloudflared, network ingress)
            └─ Caddy :8088             (ingress + app_hzr, routing berdasarkan Host)
                 ├─ profile.hzr.web.id → hzr-web:80  (Caddy statis, hasil build Astro)
                 ├─ hzr.web.id         → redirect 308 ke https://profile.hzr.web.id
                 └─ www.hzr.web.id     → redirect 308 ke https://profile.hzr.web.id
```

- Image `hzr-web` dibangun multi-stage: `node:24-alpine` menjalankan `npm ci` dan `npm run build` dengan `SITE_URL=https://profile.hzr.web.id`, lalu `dist/` disajikan `caddy:2.11-alpine`.
- `hzr-web` hanya ada di network `app_hzr` dan hanya meng-`expose` port 80; tidak ada port yang dibuka ke host. Caddy juga terhubung ke `app_hzr`.
- `/healthz` disediakan untuk pengecekan cepat.
- Compose di repo sudah memakai network `app_hzr`; tidak perlu `compose.override.yaml`.

## File di server

```text
/opt/stacks/hzr/
  compose.yaml          # disalin dari deploy/home-server/app/compose.yaml
  src/                  # checkout repo ini
  last-deployed-sha     # state auto-deploy
  last-failed-sha       # state auto-deploy
  auto-deploy.log       # log deploy otomatis
/opt/stacks/caddy/
  Caddyfile             # host profile.hzr.web.id + redirect hzr.web.id/www
/opt/stacks/cloudflared/
  .env                  # TUNNEL_TOKEN (secret, chmod 600, tidak di-commit)
```

## Setup sekali

1. Clone repo ke server:

   ```bash
   mkdir -p /opt/stacks/hzr
   git clone https://github.com/hiljaker/hilma1zr.git /opt/stacks/hzr/src
   ```

2. Tambahkan block host di `/opt/stacks/caddy/Caddyfile`:

   ```caddyfile
   http://profile.hzr.web.id:8088 {
   	encode zstd gzip

   	header {
   		Strict-Transport-Security "max-age=31536000; includeSubDomains"
   		X-Content-Type-Options "nosniff"
   		X-Frame-Options "DENY"
   		Referrer-Policy "strict-origin-when-cross-origin"
   		Permissions-Policy "camera=(), microphone=(), geolocation=()"
   	}

   	reverse_proxy hzr-web:80
   }

   http://hzr.web.id:8088 {
   	redir https://profile.hzr.web.id{uri} 308
   }

   http://www.hzr.web.id:8088 {
   	redir https://profile.hzr.web.id{uri} 308
   }
   ```

   Validasi dan reload Caddy:

   ```bash
   docker exec caddy caddy validate --config /etc/caddy/Caddyfile
   docker exec caddy caddy reload --config /etc/caddy/Caddyfile
   ```

3. Cloudflare Zero Trust: buka tunnel `tabebuya` (ID `fffbd449-de5a-439f-828a-3df4a710cf47`), tambahkan Public Hostname:

   | Subdomain | Domain | Path | Service |
   | --- | --- | --- | --- |
   | `profile` | `hzr.web.id` | kosong | `http://caddy:8088` |

   Pertahankan public hostname `hzr.web.id` dan `www.hzr.web.id` yang sudah ada agar keduanya bisa redirect ke `profile.hzr.web.id`. Cloudflare otomatis membuat CNAME proxied untuk ketiganya ke `fffbd449-de5a-439f-828a-3df4a710cf47.cfargotunnel.com`.

4. Deploy pertama:

   ```bash
   /opt/stacks/hzr/src/deploy/home-server/deploy.sh
   ```

5. Pasang auto-deploy agent di crontab user `hiljaker`:

   ```bash
   (
     crontab -l 2>/dev/null | grep -v 'hzr/src/deploy/home-server/auto-deploy.sh'
     echo '* * * * * /opt/stacks/hzr/src/deploy/home-server/auto-deploy.sh >/dev/null 2>&1'
   ) | crontab -
   ```

## Auto deploy

GitHub Actions `.github/workflows/ci.yml` berjalan pada push ke `main`, pull request, dan `workflow_dispatch`:

1. `npm ci`
2. `npm run check`
3. `npm run build` dengan `SITE_URL=https://profile.hzr.web.id`
4. Verifikasi output build: halaman EN/ID, canonical, `og.png`, PDF
5. Validasi `deploy.sh` dan `auto-deploy.sh`
6. Validasi `compose.yaml` dan Caddyfile container

Di server, cron menjalankan `auto-deploy.sh` tiap menit:

- Ambil SHA terbaru `main` lewat `git ls-remote`.
- Jika SHA sama dengan `last-deployed-sha` atau `last-failed-sha`, selesai.
- Cek GitHub Actions: deploy hanya dijalankan jika workflow `CI` untuk SHA tersebut berstatus `completed` dengan conclusion `success`.
- CI masih berjalan: cek lagi menit berikutnya. CI gagal: SHA dicatat di `last-failed-sha` dan tidak di-deploy sampai ada push baru.
- Sebelum deploy, lock file mencegah dua eksekusi bersamaan.

Repo bersifat publik, jadi pengecekan memakai GitHub API tanpa token. API hanya dipanggil saat SHA berubah atau CI belum selesai. Jika repo dijadikan privat, tambahkan token GitHub ke environment cron.

Manual deploy tetap bisa dilakukan kapan saja:

```bash
/opt/stacks/hzr/src/deploy/home-server/deploy.sh
```

Manual deploy menulis `last-deployed-sha` dan mengosongkan `last-failed-sha`.

## Operasi

```bash
cd /opt/stacks/hzr
docker compose ps
docker compose logs -f hzr-web
docker compose restart hzr-web
tail -n 40 /opt/stacks/hzr/auto-deploy.log
crontab -l

# lokal lewat Caddy
curl -sS -H 'Host: profile.hzr.web.id' http://127.0.0.1:8088/healthz
curl -sSI -H 'Host: profile.hzr.web.id' http://127.0.0.1:8088/ | head

# publik
curl -sSI https://profile.hzr.web.id/ | head
curl -sS https://profile.hzr.web.id/healthz
curl -sSI https://hzr.web.id/ | head
curl -sSI https://www.hzr.web.id/ | head
```

Verifikasi juga:

- `https://profile.hzr.web.id/` dan `https://profile.hzr.web.id/id/` mengembalikan 200.
- `https://profile.hzr.web.id/og.png` dan `.../cv/hilmawan-zaky-rukmana-cv.pdf` mengembalikan 200.
- View Source memuat `<link rel="canonical" href="https://profile.hzr.web.id/">` dan `og:image` absolut.
- `hzr.web.id` dan `www.hzr.web.id` membalas 308 ke `https://profile.hzr.web.id`.
- `/healthz` mengembalikan `ok`.
