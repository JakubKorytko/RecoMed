#!/bin/bash

# Stop static web Docker container. Volumes are not used for the web image.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(dirname "$SCRIPT_DIR")"

# shellcheck source=compose.sh
source "$SCRIPT_DIR/compose.sh"

cd "$APP_DIR" || exit 1

if [ "${RECOMED_LIMITED:-false}" = "true" ]; then
    echo "Stopping web container (limited compose)..."
else
    echo "Stopping web container..."
fi

recomed_compose stop

echo ""
echo "Stopped. Start again with: ./reco.sh start"
