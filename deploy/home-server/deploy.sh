#!/bin/sh
set -eu

# Deploy stack home server. Dipanggil dari checkout repo di server:
#   /opt/stacks/hzr/src/deploy/home-server/deploy.sh
# atau otomatis oleh auto-deploy.sh setelah CI sukses.

STACK_DIR="${HZR_STACK_DIR:-/opt/stacks/hzr}"
SRC_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)

cd "$SRC_DIR"
git fetch --quiet origin main
git reset --quiet --hard origin/main

mkdir -p "$STACK_DIR"
cd "$STACK_DIR"
cp "$SRC_DIR/deploy/home-server/app/compose.yaml" "$STACK_DIR/compose.yaml"

docker compose build
docker compose up -d --remove-orphans --wait --wait-timeout 180
docker image prune -f >/dev/null

# State untuk auto-deploy.sh: commit ini sudah ter-deploy dan tidak ada kegagalan tertunda.
git -C "$SRC_DIR" rev-parse HEAD > "$STACK_DIR/last-deployed-sha"
: > "$STACK_DIR/last-failed-sha"

docker compose ps
