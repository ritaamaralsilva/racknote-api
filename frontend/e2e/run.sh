#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
if ! command -v docker >/dev/null 2>&1 || ! docker info >/dev/null 2>&1; then
  echo "Docker CLI and a running Docker daemon are required for E2E tests." >&2
  exit 1
fi

export E2E_DB_PASSWORD
E2E_DB_PASSWORD="$(node -e "process.stdout.write(require('node:crypto').randomBytes(24).toString('hex'))")"
project="racknote-e2e-$(node -e "process.stdout.write(require('node:crypto').randomBytes(8).toString('hex'))")"
compose=(docker compose --project-name "$project" --file e2e/compose.yaml)

cleanup() {
  if ! "${compose[@]}" down; then
    echo "Failed to clean up E2E Docker project $project." >&2
    return 1
  fi
}
trap cleanup EXIT

"${compose[@]}" up -d
ready=false
for ((attempt=0; attempt<60; attempt++)); do
  if "${compose[@]}" exec -T db pg_isready -U e2e -d racknote_e2e >/dev/null 2>&1; then
    ready=true
    break
  fi
  sleep 1
done
if [[ "$ready" != true ]]; then
  echo "Test PostgreSQL did not become ready." >&2
  "${compose[@]}" logs db >&2
  exit 1
fi

port="$("${compose[@]}" port db 5432)"
port="${port##*:}"
export SPRING_DATASOURCE_URL="jdbc:postgresql://127.0.0.1:${port}/racknote_e2e"
export SPRING_DATASOURCE_USERNAME=e2e
export SPRING_DATASOURCE_PASSWORD="$E2E_DB_PASSWORD"
export E2E_DB_CONTAINER
E2E_DB_CONTAINER="$("${compose[@]}" ps -q db)"

npx playwright test "$@"
