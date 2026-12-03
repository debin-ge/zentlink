# Running Zentlink in Docker

Zentlink publishes a container image for running the daemon on a server, VM, NAS,
or homelab box. The image also serves the bundled browser web UI, so one
container gives you both the daemon API and a self-hosted UI.

The image source lives in [`docker/`](../docker/).

## How it works

The official image:

- builds `@getzentlink/server` and `@getzentlink/cli` from source-built workspace tarballs
- runs the daemon as the non-root `zentlink` user
- listens on `0.0.0.0:9368` inside the container
- enables the bundled daemon web UI with `ZENTLINK_WEB_UI_ENABLED=true`
- stores daemon state and agent credentials under `/home/zentlink`
- leaves agent CLIs out of the base image

Open the container's HTTP origin, for example `http://localhost:9368`, to load
the web UI. The served app receives a same-origin connection hint and connects
back to that daemon. Static UI files load without daemon auth; API and
WebSocket requests still require `ZENTLINK_PASSWORD` when one is configured.

Host-side CLI commands select the container explicitly, for example `zentlink project ls --host 127.0.0.1:9368`. Without an endpoint selector the CLI looks for a local home’s supervisor. Container environment settings are deployment overrides; worker restart preserves them. Your container manager owns full supervisor replacement.

## Quick Start

```bash
docker run -d --name zentlink \
  -p 9368:9368 \
  -e ZENTLINK_PASSWORD=change-me \
  -v "$PWD/zentlink-home:/home/zentlink" \
  -v "$PWD:/workspace" \
  ghcr.io/debin-ge/zentlink:latest
```

Then open:

```text
http://localhost:9368
```

If you set `ZENTLINK_PASSWORD`, enter the same password when adding the direct
daemon connection in the web UI or another Zentlink client.

## Docker Compose

Use [`docker/docker-compose.example.yml`](../docker/docker-compose.example.yml):

```bash
cp docker/docker-compose.example.yml docker-compose.yml
$EDITOR docker-compose.yml
docker compose up -d
```

Minimal example:

```yaml
services:
  zentlink:
    image: ghcr.io/debin-ge/zentlink:latest
    restart: unless-stopped
    ports:
      - "9368:9368"
    environment:
      ZENTLINK_PASSWORD: "change-me"
    volumes:
      - ./zentlink-home:/home/zentlink
      - ./workspace:/workspace
```

## Installing Agents

The base image does not preinstall Claude Code, Codex, OpenCode, Copilot, Pi, or
other agent CLIs. That keeps the default image small and avoids coupling Zentlink
releases to third-party agent release cycles.

Create a child image for the agents you use:

```Dockerfile
FROM ghcr.io/debin-ge/zentlink:latest

USER root
RUN npm install -g @openai/codex @anthropic-ai/claude-code opencode-ai
```

Build it:

```bash
docker build -f Dockerfile -t zentlink-with-agents .
```

Then use `image: zentlink-with-agents` in Compose.

Leave the child image user as root. The base entrypoint uses root only for
first-run directory setup, then drops the daemon and launched agents to the
non-root `zentlink` user.

An example child image is in
[`docker/Dockerfile.agents.example`](../docker/Dockerfile.agents.example).

You can also mount credentials from the host or run agent login once inside the
container:

```bash
docker exec -it --user zentlink zentlink codex
docker exec -it --user zentlink zentlink claude
```

Agent credentials and config persist in `/home/zentlink`, alongside daemon state.
Provider environment variables such as `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`,
`OPENAI_BASE_URL`, or `ANTHROPIC_BASE_URL` can be passed through `docker run -e`
or `compose.environment`; Zentlink passes them to launched agents.

## Volumes

| Mount            | Purpose                                                                        |
| ---------------- | ------------------------------------------------------------------------------ |
| `/home/zentlink` | Zentlink state under `.zentlink` plus agent config such as `.codex`, `.claude` |
| `/workspace`     | Code that Zentlink and launched agents can read and write                      |

The image defaults:

| Variable          | Default                    |
| ----------------- | -------------------------- |
| `HOME`            | `/home/zentlink`           |
| `ZENTLINK_HOME`   | `/home/zentlink/.zentlink` |
| `ZENTLINK_LISTEN` | `0.0.0.0:9368`             |

If you bind-mount host directories on Linux, make sure the container user can
write them. The built-in `zentlink` user has uid/gid `1000:1000`. For a different
host uid/gid, either adjust ownership on the mounted directories or run the
container with Docker's `--user` / Compose `user:` option.

## Reverse Proxies

When serving Zentlink behind a reverse proxy, forward normal HTTP requests and
WebSocket upgrades to the same daemon port.

Caddy example:

```caddy
zentlink.example.com {
  reverse_proxy 127.0.0.1:9368
}
```

Nginx example:

```nginx
server {
    listen 443 ssl;
    server_name zentlink.example.com;

    location / {
        proxy_pass http://127.0.0.1:9368;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

If you reach the daemon by DNS name, set `ZENTLINK_HOSTNAMES` so host-header
validation allows that name:

```yaml
environment:
  ZENTLINK_HOSTNAMES: "zentlink.example.com,.lan"
```

IPs and `localhost` are allowed by default.

## Security

- Set `ZENTLINK_PASSWORD` for any published port or network-reachable deployment.
- Prefer HTTPS at the reverse proxy for direct browser access.
- Use the [official Zentlink relay](https://github.com/debin-ge/zentlink-relay) for
  untrusted networks or mobile access when you do not want to expose the daemon
  port directly.
- The container is the isolation boundary for agents. Agents can read and write
  whatever you mount into `/workspace` and whatever credentials you place in
  `/home/zentlink`.
- The bundled web UI static files are public on the daemon origin. The daemon
  API and WebSocket remain protected by password auth when configured.

See [SECURITY.md](../SECURITY.md) for the daemon trust model.

## Building Locally

```bash
docker build -f docker/base/Dockerfile -t zentlink:local .
```

The source-build stage defaults to one Metro worker and a 6144 MiB Node old-space
limit. Generated protocol validators need substantial memory during web export;
parallel transforms multiply that cost. Give the Docker builder memory beyond
the heap limit for native allocations and other build processes. With Docker
Desktop, adjust the VM's memory under Settings → Resources → Memory.

Override the build settings when needed:

```bash
docker build -f docker/base/Dockerfile -t zentlink:local \
  --build-arg NODE_OPTIONS="--max-old-space-size=8192" \
  --build-arg ZENTLINK_METRO_MAX_WORKERS=1 .
```

These settings apply only to the source-build stage. Setting `NODE_OPTIONS` in
the host shell or on `docker run` does not configure the image build. If Metro
reports `Jest worker ran out of memory`, keep one worker and increase the heap
limit together with the builder's available memory.

To assert the source tree version while building:

```bash
docker build \
  --build-arg ZENTLINK_VERSION=0.1.102 \
  -t zentlink:0.1.102 \
  -f docker/base/Dockerfile \
  .
```

The Docker workflow runs on `v*` tag pushes and manual runs, and every run
publishes. A stable `vX.Y.Z` tag publishes `ghcr.io/debin-ge/zentlink:X.Y.Z` and
`ghcr.io/debin-ge/zentlink:latest`. A beta tag publishes only the exact
prerelease tag, such as `ghcr.io/debin-ge/zentlink:0.1.102-beta.1`.

To replace a Docker image without rebuilding desktop, APK, or EAS mobile
release artifacts, start the workflow by hand instead of pushing a tag:

```bash
gh workflow run docker.yml \
  --ref main \
  -f version=0.1.102-beta.1
```

`version` must match the checked-out `package.json`. A manual run moves
`latest` only with `-f latest=true`, and never for a prerelease. Every publish
also pushes `ghcr.io/debin-ge/zentlink:sha-<first 12 characters of the commit>`.
Publishing the same version again moves the version tag and leaves that commit
tag in place, so a deployment can pin it and roll back to it.

The published image is multi-arch for `linux/amd64` and `linux/arm64`.

## Troubleshooting

- **The web UI loads but cannot connect**: if `ZENTLINK_PASSWORD` is set, add a
  direct connection with the same password.
- **403 Host not allowed**: set `ZENTLINK_HOSTNAMES` to the DNS names you use.
- **Provider not available**: install that agent CLI in a child image or mount a
  runtime where the binary is on `PATH`.
- **Permission errors in `/workspace`**: make the mounted directory writable by
  uid/gid `1000:1000`, or run the container as the host uid/gid.
- **Logs**: inspect `docker logs zentlink` or
  `/home/zentlink/.zentlink/daemon.log` inside the container.
