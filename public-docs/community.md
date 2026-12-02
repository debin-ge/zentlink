---
title: Related projects
description: Projects related to Zentlink and built by the community.
nav: Related projects
order: 7
category: Getting started
---

# Related projects

These projects are related to Zentlink and built by the community.

## Plugins

Browse the [plugin registry](/plugins) for reviewed community plugins. To share your own, follow
[Publish a plugin](/docs/plugins/publishing) for package preparation and submission.
Plugins run unsandboxed; read their listing and source before installing.

## Tools and integrations

| Project                                                                                            | What it does                                                                                                                         |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| [Zentlink for VS Code](https://marketplace.visualstudio.com/items?itemName=hinnes.zentlink-vscode) | Opens the matching Zentlink project or worktree in VS Code and adds agent chat, file mentions, and editor links.                     |
| [VS Code Web plugin](https://github.com/itsjustanks/zentlink-plugin-vscode-web)                    | Opens a live Zentlink worktree in `vscode.dev` through a VS Code tunnel, including workspaces on headless hosts.                     |
| [Zentlink Icon](https://github.com/gpambrozio/zentlink-menubar)                                    | Shows workspace status across Zentlink hosts in the macOS menu bar and opens a workspace with one click.                             |
| [Zentlink Cross-Daemon Comms](https://github.com/xpufx/zentlink-cross-daemon-comms)                | Lets agents communicate with agents on another Zentlink daemon through an MCP server.                                                |
| [Zentlink Antigravity ACP](https://github.com/tiezbro/zentlink-agy-acp)                            | Connects Google Antigravity CLI to Zentlink through ACP, with Zentlink-specific context, permissions, and concurrency handling.      |
| [Desvio](https://github.com/cleiter/desvio)                                                        | Rebuilds a personal fork from a set of branches, using an agent to resolve new conflicts and Git rerere to replay known resolutions. |

## Hosting and infrastructure

| Project                                                                           | What it does                                                                                                                                                                   |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Zentlink Self-hosted](https://github.com/blockfeed/zentlink-selfhosted)          | Packages the Zentlink web UI and a local daemon as a Docker deployment.                                                                                                        |
| [Devbox Fleet](https://github.com/omrihaviv/devbox-fleet)                         | Provisions and maintains per-developer GCP devboxes with Zentlink, coding agents, and Tailscale access.                                                                        |
| [Zentlink Vercel Sandbox](https://github.com/vercel-labs/zentlink-vercel-sandbox) | Creates persistent Vercel Sandboxes running a Zentlink daemon with Codex, Claude Code, OpenCode, or Pi through Vercel AI Gateway. Pair each sandbox as a remote Zentlink host. |
