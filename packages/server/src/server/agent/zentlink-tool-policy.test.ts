import { describe, expect, test } from "vitest";
import type { ProviderZentlinkToolsPolicy } from "@getzentlink/protocol/provider-config";

import { isZentlinkToolEnabled, resolveZentlinkToolPolicy } from "./zentlink-tool-policy.js";

describe("Zentlink tool policy", () => {
  test("defaults to all Zentlink tools and resolves only the exact provider ID", () => {
    const customPolicy = {
      enabled: true,
      disabledTools: ["list_agents"],
    } satisfies ProviderZentlinkToolsPolicy;

    expect(
      resolveZentlinkToolPolicy("custom-claude", {
        claude: { zentlinkTools: { enabled: false } },
        "custom-claude": { zentlinkTools: customPolicy },
      }),
    ).toBe(customPolicy);
    expect(
      resolveZentlinkToolPolicy("other-custom", { claude: { zentlinkTools: customPolicy } }),
    ).toBe(undefined);
    expect(isZentlinkToolEnabled(undefined, "list_agents")).toBe(true);
  });

  test("applies the provider gate and sparse disabled tools without filtering speak", () => {
    expect(isZentlinkToolEnabled({ enabled: false }, "list_agents")).toBe(false);
    expect(isZentlinkToolEnabled({ enabled: false }, "speak")).toBe(true);
    expect(
      isZentlinkToolEnabled({ enabled: true, disabledTools: ["list_agents"] }, "list_agents"),
    ).toBe(false);
    expect(
      isZentlinkToolEnabled({ enabled: true, disabledTools: ["list_agents"] }, "create_agent"),
    ).toBe(true);
  });
});
