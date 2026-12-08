#!/bin/sh
set -e

echo "Applying database migrations..."
attempt=0
until npx prisma migrate deploy; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge 30 ]; then
    echo "Database was not ready after 30 attempts." >&2
    exit 1
  fi
  echo "Database not ready (attempt $attempt). Retrying in 2 seconds..."
  sleep 2
done

echo "Starting Next.js..."
exec node server.js
