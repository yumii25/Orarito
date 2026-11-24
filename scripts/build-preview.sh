#!/usr/bin/env bash
# Static preview build (middleware is server-only, so it is set aside during export).
set -e
mv src/middleware.ts /tmp/orarito-middleware.ts
trap 'mv /tmp/orarito-middleware.ts src/middleware.ts' EXIT
STATIC_EXPORT=1 npx next build
