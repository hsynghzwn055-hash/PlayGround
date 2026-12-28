#!/usr/bin/env bash
set -Eeuo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "PORT must be numeric: $PORT" >&2; exit 1; }

if [[ -f package-lock.json ]]; then
  /usr/bin/time -p npm ci
else
  /usr/bin/time -p npm install
fi
/usr/bin/time -p npm run build
[[ -d "$PROJECT_DIR/dist" && -f "$PROJECT_DIR/dist/index.html" ]] || { echo 'Build did not create dist/index.html.' >&2; exit 1; }

# Deployment metadata belongs to the worker, while the actual build stays in this project.
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
/usr/bin/time -p mkdir -p "$OPENCODE_WEB_DIR"
/usr/bin/time -p node -e 'const fs=require("node:fs"); const p=process.argv[1]; const d=process.argv[2]; fs.writeFileSync(process.argv[3], JSON.stringify({project:p,directory:d}))' "$PROJECT_DIR" "$PROJECT_DIR/dist" "$OPENCODE_WEB_DIR/deployment-output.json"

# Keep the preview server in the foreground for the controller-owned tmux session.
/usr/bin/time -p npm run preview -- --host 0.0.0.0 --port "$PORT"
