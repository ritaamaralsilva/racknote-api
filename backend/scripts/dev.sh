#!/usr/bin/env bash
set -euo pipefail

BACKEND_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$BACKEND_DIR"

if [[ ! -f ../.env ]]; then
  echo "Missing .env in the repository root. Create it from .env.example first." >&2
  exit 1
fi

exec ./scripts/env.sh env SPRING_PROFILES_ACTIVE=local-review ./mvnw spring-boot:run "$@"
