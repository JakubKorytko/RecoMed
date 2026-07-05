#!/bin/bash

# RecoMed client management script.
#
# Usage: ./reco.sh [--limited] <command> [arguments]
#
# Commands:
#   start     Start static web in Docker (docker-compose.web.yml)
#   stop      Stop web container
#   check     Lint, TypeScript, and React Compiler (summary report)
#   dev       Expo dev server (Metro) - pass extra flags after --
#   help      Show help

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SCRIPTS_DIR="$SCRIPT_DIR/scripts"
ENV_FILE="$SCRIPT_DIR/.env"

if [ -f "$ENV_FILE" ]; then
    set -a
    # shellcheck source=/dev/null
    source "$ENV_FILE"
    set +a
fi

RECOMED_LIMITED=false
RECO_ARGS=()
for arg in "$@"; do
    case "$arg" in
        --limited)
            RECOMED_LIMITED=true
            ;;
        *)
            RECO_ARGS+=("$arg")
            ;;
    esac
done

set -- "${RECO_ARGS[@]}"
export RECOMED_LIMITED

show_help() {
    cat <<'EOF'
RecoMed client script

Usage: ./reco.sh [--limited] <command> [arguments]

Commands:
  start [flags]   Static web in Docker (Expo export + serve)
  stop            Stop web container
  check           Lint + ts-check + react-compiler (one report)
  dev [flags]     npx expo start (Metro dev server)
  help            Show this help

Docker:
  --limited       Apply docker-compose.limited.yml (with start/stop)

Start flags:
  --build         Rebuild image before up

Examples:
  ./reco.sh start
  ./reco.sh start --build
  ./reco.sh --limited start --build
  ./reco.sh check
  ./reco.sh dev
  ./reco.sh dev -- --web -c
EOF
}

if [ $# -eq 0 ]; then
    echo "Error: No command provided" >&2
    echo ""
    show_help
    exit 1
fi

COMMAND=$1
shift

case "$COMMAND" in
    start)
        "$SCRIPTS_DIR/start.sh" "$@"
        ;;
    stop)
        "$SCRIPTS_DIR/stop.sh" "$@"
        ;;
    check)
        "$SCRIPTS_DIR/check.sh" "$@"
        ;;
    dev)
        cd "$SCRIPT_DIR" || exit 1
        exec npx expo start "$@"
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "Error: Unknown command '$COMMAND'" >&2
        echo ""
        show_help
        exit 1
        ;;
esac
