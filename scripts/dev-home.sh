#!/usr/bin/env bash

default_dev_zentlink_root() {
  git rev-parse --show-toplevel 2>/dev/null || pwd
}

seed_worktree_zentlink_home() {
  local script_dir
  script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  node "$script_dir/seed-dev-home.mjs" "${ZENTLINK_DEV_SEED_HOME:-$HOME/.zentlink}" "$1"
}

configure_dev_daemon_config() {
  if [ -z "${ZENTLINK_LISTEN:-}" ]; then
    return
  fi

  mkdir -p "$ZENTLINK_HOME"
  node -e '
const fs = require("fs");
const [path, listen] = [process.argv[1], process.argv[2]];
let cfg = {};
try { cfg = JSON.parse(fs.readFileSync(path, "utf8")); } catch {}
cfg.version = cfg.version || 1;
cfg.daemon = cfg.daemon || {};
cfg.daemon.listen = listen;
cfg.daemon.cors = cfg.daemon.cors || {};
cfg.daemon.cors.allowedOrigins = ["*"];
fs.writeFileSync(path, JSON.stringify(cfg, null, 2));
' "$ZENTLINK_HOME/config.json" "$ZENTLINK_LISTEN"
}

resolve_dev_daemon_endpoint() {
  if [ -n "${ZENTLINK_DEV_DAEMON_ENDPOINT:-}" ]; then
    echo "$ZENTLINK_DEV_DAEMON_ENDPOINT"
    return
  fi

  case "${ZENTLINK_LISTEN:-127.0.0.1:9369}" in
    0.0.0.0:*) echo "localhost:${ZENTLINK_LISTEN#0.0.0.0:}" ;;
    127.0.0.1:*) echo "localhost:${ZENTLINK_LISTEN#127.0.0.1:}" ;;
    *) echo "$ZENTLINK_LISTEN" ;;
  esac
}

configure_dev_zentlink_home() {
  if [ -n "${ZENTLINK_HOME:-}" ]; then
    export ZENTLINK_HOME
    if [ -n "${ZENTLINK_DEV_SEED_HOME:-}" ]; then
      seed_worktree_zentlink_home "$ZENTLINK_HOME"
    fi
    mkdir -p "$ZENTLINK_HOME"
    if [ "${ZENTLINK_DEV_MANAGED_HOME:-0}" = "1" ] || [ -n "${ZENTLINK_DEV_SEED_HOME:-}" ]; then
      configure_dev_daemon_config
    fi
    return
  fi

  export ZENTLINK_HOME
  local dev_root
  dev_root="${ZENTLINK_DEV_ROOT:-$(default_dev_zentlink_root)}"
  ZENTLINK_HOME="$dev_root/.dev/zentlink-home"
  export ZENTLINK_DEV_MANAGED_HOME=1

  if [ -n "${ZENTLINK_DEV_SEED_HOME:-}" ]; then
    seed_worktree_zentlink_home "$ZENTLINK_HOME"
  fi

  mkdir -p "$ZENTLINK_HOME"
  configure_dev_daemon_config
}

configure_dev_command_env() {
  if [ -z "${ZENTLINK_LISTEN:-}" ]; then
    if [ -n "${ZENTLINK_SERVICE_DAEMON_PORT:-}" ]; then
      export ZENTLINK_LISTEN="0.0.0.0:${ZENTLINK_SERVICE_DAEMON_PORT}"
    else
      export ZENTLINK_LISTEN="127.0.0.1:9369"
    fi
  fi

  configure_dev_zentlink_home
}

if [ "${BASH_SOURCE[0]}" = "$0" ]; then
  if [ "$#" -gt 0 ]; then
    configure_dev_command_env
    exec "$@"
  fi

  configure_dev_zentlink_home
fi
