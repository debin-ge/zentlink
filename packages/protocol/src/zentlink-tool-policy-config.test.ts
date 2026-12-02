import { describe, expect, test } from "vitest";

import { MutableDaemonConfigPatchSchema, MutableDaemonConfigSchema } from "./messages.js";
import { ProviderOverrideSchema, ProviderZentlinkToolsPolicySchema } from "./provider-config.js";

describe("provider Zentlink-tool policy", () => {
  test("accepts arbitrary tool IDs and leaves an empty policy enabled by default", () => {
    expect(
      ProviderZentlinkToolsPolicySchema.parse({
        disabledTools: ["future_tool", "browser_future_tool"],
      }),
    ).toEqual({
      disabledTools: ["future_tool", "browser_future_tool"],
    });
    expect(ProviderZentlinkToolsPolicySchema.parse({})).toEqual({});
    expect(ProviderOverrideSchema.parse({}).zentlinkTools).toBeUndefined();
  });

  test("accepts zentlinkTools on persisted provider overrides", () => {
    expect(
      ProviderOverrideSchema.parse({
        extends: "claude",
        zentlinkTools: {
          enabled: false,
          disabledTools: ["create_workspace"],
        },
      }).zentlinkTools,
    ).toEqual({
      enabled: false,
      disabledTools: ["create_workspace"],
    });
  });

  test("accepts zentlinkTools when reading and patching mutable daemon providers", () => {
    expect(
      MutableDaemonConfigSchema.parse({
        mcp: { injectIntoAgents: true },
        providers: {
          codex: {
            zentlinkTools: { enabled: false, disabledTools: ["future_tool"] },
          },
        },
      }).providers.codex?.zentlinkTools,
    ).toEqual({
      enabled: false,
      disabledTools: ["future_tool"],
    });

    expect(
      MutableDaemonConfigPatchSchema.parse({
        providers: {
          codex: {
            zentlinkTools: { disabledTools: ["browser_future_tool"] },
          },
        },
      }).providers?.codex?.zentlinkTools,
    ).toEqual({ disabledTools: ["browser_future_tool"] });
  });
});
