# Deploy home server (`tabebuya`)

Situs statis ini berjalan di server rumah (`ssh tabebuya`), disajikan oleh container `hzr-web` di network Docker `backend`, lalu diekspos lewat **Cloudflare Tunnel** yang sama dengan FORSETTI dan PayManeSayMane.

## Topologi

```text
internet
  └─ https://hzr.web.id  (Cloudflare edge, HTTPS otomatis)
       └─ Cloudflare Tunnel "tabebuya" (container cloudflared, network backend)
            └─ Caddy :8088  (routing berdasarkan Host)
                 ├─ hzr.web.id      → hzr-web:80  (Caddy statis, hasil build Astro)
                 └─ www.hzr.web.id  → redirect 308 ke https://hzr.web.id
```

- Image `hzr-web` dibangun multi-stage: `node:24-alpine` menjalankan `npm ci` dan `npm run build` dengan `SITE_URL=https://hzr.web.id`, lalu hasil `dist/` disajikan oleh `caddy:2.11-alpine`.
- Container hanya di-`expose` di network `backend`; tidak ada port yang dibuka ke host.
- `/healthz` disediakan untuk pengecekan cepat.

## File di server

```text
/opt/stacks/hzr/
  compose.yaml        # disalin dari deploy/home-server/app/compose.yaml
  src/                # checkout repo ini
/opt/stacks/caddy/
  Caddyfile           # block host hzr.web.id dan www.hzr.web.id
/opt/stacks/cloudflared/
  .env                # TUNNEL_TOKEN (secret, chmod 600, tidak di-commit)
```

## Setup sekali

1. Clone repo ke server:

   ```bash
   sudo mkdir -p /opt/stacks/hzr
   sudo chown "$USER":"$USER" /opt/stacks/hzr
   git clone https://github.com/hiljaker/hilma1zr.git /opt/stacks/hzr/src
   ```

2. Tambahkan block host di akhir `/opt/stacks/caddy/Caddyfile`:

   ```caddyfile
   http://hzr.web.id:8088 {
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

   http://www.hzr.web.id:8088 {
   	redir https://hzr.web.id{uri} permanent
   }
   ```

3. Validasi dan reload Caddy:

   ```bash
   docker exec caddy caddy validate --config /etc/caddy/Caddyfile
   docker exec caddy caddy reload --config /etc/caddy/Caddyfile
   ```

4. Cloudflare Zero Trust: buka tunnel `tabebuya` (ID `fffbd449-de5a-439f-828a-3df4a710cf47`), tambahkan Public Hostname:

   | Subdomain | Domain | Path | Service |
   | --- | --- | --- | --- |
   | (kosong) | `hzr.web.id` | kosong | `http://caddy:8088` |
   | `www` | `hzr.web.id` | kosong | `http://caddy:8088` |

   Dengan domain yang sama di akun Cloudflare, dashboard membuat record DNS proxied ke tunnel:

   - `hzr.web.id` CNAME ke `fffbd449-de5a-439f-828a-3df4a710cf47.cfargotunnel.com` (proxied, flattening di apex)
   - `www.hzr.web.id` CNAME ke target yang sama (proxied)

   Jika record dibuat manual, pastikan keduanya **Proxied** (awan oranye), bukan DNS only.

5. Deploy:

   ```bash
   /opt/stacks/hzr/src/deploy/home-server/deploy.sh
   ```

## Deploy ulang

```bash
/opt/stacks/hzr/src/deploy/home-server/deploy.sh
```

Script akan `git fetch/reset --hard origin/main`, menyalin compose, build image, lalu `docker compose up -d --wait`.

## Operasi

```bash
cd /opt/stacks/hzr
docker compose ps
docker compose logs -f hzr-web
docker compose restart hzr-web

# lokal lewat Caddy
curl -sS -H 'Host: hzr.web.id' http://127.0.0.1:8088/healthz
curl -sSI -H 'Host: hzr.web.id' http://127.0.0.1:8088/ | head

# publik
curl -sSI https://hzr.web.id/ | head
curl -sS https://hzr.web.id/healthz
curl -sSI https://www.hzr.web.id/ | head
```

Verifikasi juga:

- `https://hzr.web.id/` dan `https://hzr.web.id/id/` mengembalikan 200.
- `https://hzr.web.id/og.png` dan `https://hzr.web.id/cv/hilmawan-zaky-rukmana-cv.pdf` mengembalikan 200.
- View Source memuat `<link rel="canonical" href="https://hzr.web.id/">` dan `og:image` absolut.
- `/healthz` mengembalikan `ok`.
