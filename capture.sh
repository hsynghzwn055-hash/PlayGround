#!/usr/bin/env bash
set -Eeuo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
CAPTURE_URL="${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
CAPTURE_DIR="${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory}"
[[ "$CAPTURE_URL" == http://* || "$CAPTURE_URL" == https://* ]] || { echo 'CAPTURE_URL must be an http(s) URL.' >&2; exit 1; }
/usr/bin/time -p mkdir -p "$CAPTURE_DIR"

# Runtime capture launches and closes its own browser, waits for app rendering, and
# classifies transient browser/navigation failures as exit 75.
export CAPTURE_URL CAPTURE_DIR CAPTURE_READY_SELECTOR='.card' CAPTURE_STRICT=1
/usr/bin/time -p node "${RUNTIME_DIR:?}/scripts/default-capture.mjs"
