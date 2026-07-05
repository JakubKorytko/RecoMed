#!/bin/bash
# Shared docker compose wrapper for static web. Sourced by reco.sh scripts.
# Set RECOMED_LIMITED=true (reco.sh --limited) to apply docker-compose.limited.yml.

recomed_compose() {
    local compose_files=(-f docker-compose.web.yml)

    if [ "${RECOMED_LIMITED:-false}" = "true" ]; then
        compose_files+=(-f docker-compose.limited.yml)
    fi

    docker compose "${compose_files[@]}" "$@"
}

recomed_compose_files_hint() {
    local compose_files=(-f docker-compose.web.yml)
    if [ "${RECOMED_LIMITED:-false}" = "true" ]; then
        compose_files+=(-f docker-compose.limited.yml)
    fi
    printf '%s ' "${compose_files[@]}"
}
