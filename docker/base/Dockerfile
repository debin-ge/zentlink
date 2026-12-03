# syntax=docker/dockerfile:1

ARG NODE_IMAGE=node:22-bookworm-slim
FROM --platform=$BUILDPLATFORM ${NODE_IMAGE} AS source-pack

ARG ZENTLINK_VERSION
ARG NODE_OPTIONS=--max-old-space-size=6144
ARG ZENTLINK_METRO_MAX_WORKERS=1

ENV ONNXRUNTIME_NODE_INSTALL=skip \
    NODE_OPTIONS=${NODE_OPTIONS} \
    ZENTLINK_METRO_MAX_WORKERS=${ZENTLINK_METRO_MAX_WORKERS}

WORKDIR /tmp/zentlink-src
COPY . .

RUN set -eux; \
    if [ -n "${ZENTLINK_VERSION:-}" ]; then \
      test "$(node -p "require('./package.json').version")" = "${ZENTLINK_VERSION}"; \
    fi; \
    node -e 'const fs=require("node:fs"); const pkg=JSON.parse(fs.readFileSync("package.json","utf8")); delete pkg.scripts.prepare; fs.writeFileSync("package.json", `${JSON.stringify(pkg)}\n`);'; \
    npm ci

RUN set -eux; \
    mkdir -p /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/highlight --pack-destination /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/relay --pack-destination /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/protocol --pack-destination /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/client --pack-destination /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/plugin --pack-destination /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/server --pack-destination /tmp/zentlink-packs; \
    npm pack --workspace=@getzentlink/cli --pack-destination /tmp/zentlink-packs

FROM ${NODE_IMAGE}

ENV HOME=/home/zentlink \
    ZENTLINK_HOME=/home/zentlink/.zentlink \
    ZENTLINK_LISTEN=0.0.0.0:9368 \
    ZENTLINK_WEB_UI_ENABLED=true \
    ZENTLINK_LOG_FORMAT=json \
    ZENTLINK_LOG_LEVEL=info \
    CLAUDE_CONFIG_DIR=/home/zentlink/.claude \
    CODEX_HOME=/home/zentlink/.codex \
    XDG_CONFIG_HOME=/home/zentlink/.config \
    XDG_DATA_HOME=/home/zentlink/.local/share \
    XDG_STATE_HOME=/home/zentlink/.local/state \
    XDG_CACHE_HOME=/home/zentlink/.cache \
    ONNXRUNTIME_NODE_INSTALL=skip

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends \
      bash \
      ca-certificates \
      curl \
      git \
      gosu \
      lbzip2 \
      openssh-client \
      procps \
      tini; \
    rm -rf /var/lib/apt/lists/*

COPY --from=source-pack /tmp/zentlink-packs /tmp/zentlink-packs
RUN set -eux; \
	npm install -g /tmp/zentlink-packs/*.tgz; \
    rm -rf /tmp/zentlink-packs; \
    npm cache clean --force; \
    server_entry="$(npm root -g)/@getzentlink/server/dist/scripts/supervisor-entrypoint.js"; \
    test -f "$server_entry"; \
    printf '%s\n' "$server_entry" > /etc/zentlink-server-entry; \
    node --check "$server_entry"

RUN set -eux; \
    existing_group="$(getent group 1000 | cut -d: -f1 || true)"; \
    if [ -n "$existing_group" ] && [ "$existing_group" != "zentlink" ]; then \
      groupmod --new-name zentlink "$existing_group"; \
    elif [ -z "$existing_group" ]; then \
      groupadd --gid 1000 zentlink; \
    fi; \
    existing_user="$(getent passwd 1000 | cut -d: -f1 || true)"; \
    if [ -n "$existing_user" ] && [ "$existing_user" != "zentlink" ]; then \
      usermod --login zentlink --gid zentlink --home /home/zentlink --shell /bin/bash "$existing_user"; \
    elif [ -z "$existing_user" ]; then \
      useradd --uid 1000 --gid zentlink --create-home --home-dir /home/zentlink --shell /bin/bash zentlink; \
    fi; \
    mkdir -p \
      /workspace \
      "$ZENTLINK_HOME" \
      "$CLAUDE_CONFIG_DIR" \
      "$CODEX_HOME" \
      "$XDG_CONFIG_HOME" \
      "$XDG_DATA_HOME" \
      "$XDG_STATE_HOME" \
      "$XDG_CACHE_HOME"; \
    chown -R zentlink:zentlink /home/zentlink /workspace

COPY docker/base/rootfs/ /
RUN chmod +x /usr/local/bin/zentlink-docker-entrypoint

WORKDIR /workspace

EXPOSE 9368
VOLUME ["/home/zentlink"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "const listen=process.env.ZENTLINK_LISTEN||'0.0.0.0:9368'; const m=listen.match(/:(\\d+)$/); const port=m?Number(m[1]):9368; require('http').get({hostname:'127.0.0.1',port,path:'/api/health'},r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"

ENTRYPOINT ["/usr/bin/tini", "--", "/usr/local/bin/zentlink-docker-entrypoint"]
