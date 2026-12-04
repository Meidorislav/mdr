#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

target="${SSH_USER:-root}@${SSH_HOST:-185.74.47.121}"
release="$(date -u +%Y%m%dT%H%M%SZ)-$(git rev-parse --short HEAD)-${RANDOM}"
remote_dir="/var/www/mdr/releases/$release"

pnpm run build
ssh -o BatchMode=yes "$target" "mkdir -p '$remote_dir'"
COPYFILE_DISABLE=1 tar -C dist -czf - . | ssh -o BatchMode=yes "$target" "tar -xzf - -C '$remote_dir'"
# Keep previous releases for rollback; switch only after the upload is complete.
ssh -o BatchMode=yes "$target" "set -eu; test -s '$remote_dir/index.html'; chmod -R a+rX '$remote_dir'; ln -s '$remote_dir' '/var/www/mdr/.current-$release'; mv -Tf '/var/www/mdr/.current-$release' /var/www/mdr/current"
echo "Deployed $release to https://meidori.tech"
