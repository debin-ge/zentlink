#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="$SCRIPT_DIR/../node_modules/.bin:$PATH"

source "$SCRIPT_DIR/dev-home.sh"

export ZENTLINK_LISTEN="${ZENTLINK_LISTEN:-127.0.0.1:9369}"
configure_dev_zentlink_home

if [ -z "${ZENTLINK_LOCAL_MODELS_DIR}" ]; then
  export ZENTLINK_LOCAL_MODELS_DIR="$HOME/.zentlink/models/local-speech"
  mkdir -p "$ZENTLINK_LOCAL_MODELS_DIR"
fi

echo "══════════════════════════════════════════════════════"
echo "  Zentlink Dev Daemon"
echo "══════════════════════════════════════════════════════"
echo "  Home:    ${ZENTLINK_HOME}"
echo "  Models:  ${ZENTLINK_LOCAL_MODELS_DIR}"
echo "  Listen:  ${ZENTLINK_LISTEN}"
echo "══════════════════════════════════════════════════════"

export ZENTLINK_CORS_ORIGINS="${ZENTLINK_CORS_ORIGINS:-*}"
export ZENTLINK_NODE_INSPECT="${ZENTLINK_NODE_INSPECT:---inspect=0}"

if [ "${ZENTLINK_SKIP_DEV_SERVER_BUILD:-0}" = "1" ]; then
  exec npm run dev:server:watch
fi

exec sh -c 'npm run build:server-deps && npm run dev:server:watch'
