import { describe, expect, test } from "vitest";

import type { AgentSessionConfig } from "./agent-sdk-types.js";
import { withRuntimeZentlinkMcpServer } from "./runtime-mcp-config.js";

const BASE_CONFIG: AgentSessionConfig = {
  provider: "claude",
  cwd: "/tmp/agent",
};

describe("withRuntimeZentlinkMcpServer", () => {
  test("injects the zentlink MCP server with a bearer header when a token is provided", () => {
    const result = withRuntimeZentlinkMcpServer({
      config: BASE_CONFIG,
      agentId: "agent-1",
      mcpBaseUrl: "http://127.0.0.1:9368/mcp/agents",
      mcpAuthToken: "cap-token",
    });

    expect(result.mcpServers?.zentlink).toEqual({
      type: "http",
      url: "http://127.0.0.1:9368/mcp/agents?callerAgentId=agent-1",
      headers: { Authorization: "Bearer cap-token" },
    });
  });

  test("omits the header when no token is available", () => {
    const result = withRuntimeZentlinkMcpServer({
      config: BASE_CONFIG,
      agentId: "agent-1",
      mcpBaseUrl: "http://127.0.0.1:9368/mcp/agents",
      mcpAuthToken: null,
    });

    expect(result.mcpServers?.zentlink).toEqual({
      type: "http",
      url: "http://127.0.0.1:9368/mcp/agents?callerAgentId=agent-1",
    });
  });

  test("does not inject when no MCP base URL is configured", () => {
    const result = withRuntimeZentlinkMcpServer({
      config: BASE_CONFIG,
      agentId: "agent-1",
      mcpBaseUrl: null,
      mcpAuthToken: "cap-token",
    });

    expect(result.mcpServers).toBeUndefined();
  });
});
