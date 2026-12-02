import { describe, expect, it } from "vitest";

import {
  getZentlinkToolLeafName,
  isZentlinkToolName,
} from "@getzentlink/protocol/tool-name-normalization";

describe("isZentlinkToolName", () => {
  it("detects Claude Code format", () => {
    expect(isZentlinkToolName("mcp__zentlink__create_agent")).toBe(true);
    expect(isZentlinkToolName("mcp__zentlink__list_agents")).toBe(true);
  });

  it("detects zentlink_voice variant", () => {
    expect(isZentlinkToolName("mcp__zentlink_voice__create_agent")).toBe(true);
    expect(isZentlinkToolName("zentlink_voice.create_agent")).toBe(true);
  });

  it("excludes speak tools", () => {
    expect(isZentlinkToolName("mcp__zentlink_voice__speak")).toBe(false);
    expect(isZentlinkToolName("mcp__zentlink__speak")).toBe(false);
    expect(isZentlinkToolName("zentlink.speak")).toBe(false);
  });

  it("detects Codex dot format", () => {
    expect(isZentlinkToolName("zentlink.create_agent")).toBe(true);
  });

  it("rejects non-zentlink tools", () => {
    expect(isZentlinkToolName("Bash")).toBe(false);
    expect(isZentlinkToolName("Read")).toBe(false);
    expect(isZentlinkToolName("mcp__other_server__some_tool")).toBe(false);
  });
});

describe("getZentlinkToolLeafName", () => {
  it("extracts leaf from Claude Code format", () => {
    expect(getZentlinkToolLeafName("mcp__zentlink__create_agent")).toBe("create_agent");
  });

  it("extracts leaf from Codex format", () => {
    expect(getZentlinkToolLeafName("zentlink.create_agent")).toBe("create_agent");
    expect(getZentlinkToolLeafName("zentlink.list_agents")).toBe("list_agents");
  });

  it("returns null for non-zentlink tools", () => {
    expect(getZentlinkToolLeafName("Bash")).toBeNull();
  });
});
