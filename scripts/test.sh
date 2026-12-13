#!/usr/bin/env bash
cd "$(dirname "$0")/.."

docker compose --env-file .env.test -f docker-compose.test.yml up -d
