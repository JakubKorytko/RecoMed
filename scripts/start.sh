#!/bin/bash

# Start static web in Docker (Expo export + serve).
#
#   ./reco.sh start
#   ./reco.sh --limited start --build

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(dirname "$SCRIPT_DIR")"

# shellcheck source=compose.sh
source "$SCRIPT_DIR/compose.sh"

BUILD_FLAG=""

usage() {
    cat <<'EOF'
Usage: ./reco.sh start [flags]

Flags:
  --build    Rebuild image before starting
  -h, --help Show this help

Global (before the command):
  --limited  Apply docker-compose.limited.yml (CPU/RAM caps)

Examples:
  ./reco.sh start
  ./reco.sh start --build
  ./reco.sh --limited start --build
EOF
}

while [ $# -gt 0 ]; do
    case "$1" in
        --build)
            BUILD_FLAG="--build"
            shift
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        *)
            echo "Error: unknown flag '$1'" >&2
            usage >&2
            exit 1
            ;;
    esac
done

cd "$APP_DIR" || exit 1

if [ ! -f .env ]; then
    echo "Warning: .env missing. Copy .env.staging.example or .env.example first." >&2
fi

if [ "${RECOMED_LIMITED:-false}" = "true" ]; then
    echo "Starting web container (limited overlay)..."
else
    echo "Starting web container..."
fi

# shellcheck disable=SC2086
recomed_compose up -d $BUILD_FLAG

WEB_PORT="${WEB_PORT:-8080}"
echo ""
echo "Web is up at http://127.0.0.1:${WEB_PORT}"
echo "Rebuild after EXPO_PUBLIC_* changes: ./reco.sh start --build"
echo "Logs: docker compose $(recomed_compose_files_hint)logs -f web"
