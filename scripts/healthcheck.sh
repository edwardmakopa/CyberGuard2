#!/usr/bin/env sh
set -eu
curl -fsS "http://127.0.0.1:${PORT:-3000}/api/health" >/dev/null
