#!/bin/sh
set -eu

# Auto-deploy agent untuk tabebuya.
#
# Dipanggil cron tiap menit:
#   * * * * * /opt/stacks/hzr/src/deploy/home-server/auto-deploy.sh >/dev/null 2>&1
#
# Alur:
#   1. Ambil SHA terbaru branch main (git ls-remote, tanpa rate limit API).
#   2. Jika SHA itu sudah ter-deploy atau sudah ditandai gagal, selesai.
#   3. Tanya GitHub Actions apakah workflow CI untuk SHA tersebut sudah sukses.
#   4. Hanya jika sukses, jalankan deploy.sh. Jika CI masih jalan, cek lagi menit berikutnya.
#
# Repo bersifat publik, jadi API GitHub dipakai tanpa token. Jika repo dijadikan privat,
# tambahkan GITHUB_TOKEN ke environment cron dan pakai header Authorization.

PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
export PATH

STACK_DIR="${HZR_STACK_DIR:-/opt/stacks/hzr}"
SRC_DIR="$STACK_DIR/src"
DEPLOY_SCRIPT="$SRC_DIR/deploy/home-server/deploy.sh"
REPO="hiljaker/hilma1zr"
WORKFLOW="ci.yml"
BRANCH="main"
DEPLOYED_FILE="$STACK_DIR/last-deployed-sha"
FAILED_FILE="$STACK_DIR/last-failed-sha"
LOG_FILE="$STACK_DIR/auto-deploy.log"

mkdir -p "$STACK_DIR"

# Cegah dua eksekusi bersamaan (cron tiap menit vs deploy yang masih berjalan).
exec 9>"$STACK_DIR/.auto-deploy.lock"
flock -n 9 || exit 0

log() {
	printf '%s %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*" >> "$LOG_FILE"
}

latest=$(git ls-remote "https://github.com/$REPO.git" "refs/heads/$BRANCH" | awk '{print $1}')
[ -n "$latest" ] || exit 0

deployed=$(cat "$DEPLOYED_FILE" 2>/dev/null || true)
failed=$(cat "$FAILED_FILE" 2>/dev/null || true)
if [ "$latest" = "$deployed" ] || [ "$latest" = "$failed" ]; then
	exit 0
fi

runs=$(curl -fsS --max-time 20 \
	"https://api.github.com/repos/$REPO/actions/workflows/$WORKFLOW/runs?head_sha=$latest&per_page=10" \
	2>/dev/null || true)
[ -n "$runs" ] || exit 0

verdict=$(printf '%s' "$runs" | python3 -c '
import json, sys

want = sys.argv[1]
try:
    data = json.load(sys.stdin)
except Exception:
    print("pending")
    raise SystemExit

runs = [r for r in data.get("workflow_runs", []) if r.get("head_sha") == want]
if not runs:
    print("pending")
    raise SystemExit

run = max(runs, key=lambda r: (int(r.get("run_attempt") or 1), r.get("updated_at") or ""))
if run.get("status") != "completed":
    print("pending")
elif run.get("conclusion") == "success":
    print("success")
else:
    print("failed:" + str(run.get("conclusion")))
' "$latest")

case "$verdict" in
	success)
		log "auto-deploy start $latest"
		if "$DEPLOY_SCRIPT" >> "$LOG_FILE" 2>&1; then
			log "auto-deploy success $latest"
		else
			printf '%s\n' "$latest" > "$FAILED_FILE"
			log "auto-deploy failed $latest; fix and push again or run deploy.sh manually"
		fi
		;;
	failed:*)
		printf '%s\n' "$latest" > "$FAILED_FILE"
		log "CI ${verdict#failed:} for $latest; deploy skipped"
		;;
esac
