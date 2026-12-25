#!/bin/bash

# Run lint, TypeScript, and React Compiler checks with a single summary.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(dirname "$SCRIPT_DIR")"

cd "$APP_DIR" || exit 1

if [ ! -d node_modules ]; then
    echo "Error: node_modules missing. Run: npm install" >&2
    exit 1
fi

CHECKS=(
    "lint|npm run lint --silent"
    "typescript|npm run ts-check"
    "react-compiler|npm run react-compiler-quiet"
)

# The recordings are a separate package, checked only where it is installed.
if [ -d tutorials/node_modules/playwright ]; then
    CHECKS+=("tutorials|npm run tutorials:verify --silent")
fi

tmpdir=$(mktemp -d)
trap 'rm -rf "$tmpdir"' EXIT

failures=()
passed=()

echo "Running checks..."
echo ""

for entry in "${CHECKS[@]}"; do
    name="${entry%%|*}"
    cmd="${entry#*|}"

    printf '  %-16s ' "$name"

    if ( cd "$APP_DIR" && eval "$cmd" >"$tmpdir/$name.out" 2>&1 ); then
        printf 'ok\n'
        passed+=("$name")
    else
        printf 'FAILED\n'
        failures+=("$name")
    fi
done

echo ""

if [ ${#failures[@]} -eq 0 ]; then
    echo "All good (${passed[*]})."
    exit 0
fi

echo "Failed: ${failures[*]}"

for name in "${failures[@]}"; do
    echo ""
    echo "── ${name} ──"
    cat "$tmpdir/$name.out"
done

exit 1
