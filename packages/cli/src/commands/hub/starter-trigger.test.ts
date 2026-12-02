import { describe, expect, it } from "vitest";
import { availableStarterTriggerConnections } from "./starter-trigger.js";

describe("starter trigger connections", () => {
  it("returns only concrete connections that can back the generated trigger", () => {
    expect(
      availableStarterTriggerConnections(
        {
          github: [
            {
              slug: "github-debin-ge",
              accountLogin: "debin-ge",
              accountType: "Organization",
              repositories: ["debin-ge/zentlink"],
            },
          ],
          slack: [{ slug: "zentlink", teamName: "Zentlink" }],
          discord: [{ slug: "zentlink-discord", guildName: "Zentlink Discord" }],
          daemons: [],
          linear: [],
        },
        "debin-ge/zentlink",
      ),
    ).toEqual([
      {
        id: "github:debin-ge/zentlink",
        label: "GitHub — debin-ge/zentlink",
        provider: "github",
        filters: { connection: "github-debin-ge", repo: "debin-ge/zentlink" },
      },
      {
        id: "slack:zentlink",
        label: "Slack — Zentlink",
        provider: "slack",
        filters: { connection: "zentlink" },
      },
      {
        id: "discord:zentlink-discord",
        label: "Discord — Zentlink Discord",
        provider: "discord",
        filters: { connection: "zentlink-discord" },
      },
    ]);
  });

  it("does not offer GitHub when the current repository is not connected", () => {
    expect(
      availableStarterTriggerConnections(
        {
          github: [
            {
              slug: "github-debin-ge",
              accountLogin: "debin-ge",
              accountType: "Organization",
              repositories: ["debin-ge/zentlink-hub"],
            },
          ],
          slack: [],
          discord: [],
          daemons: [],
          linear: [],
        },
        "debin-ge/zentlink",
      ),
    ).toEqual([]);
  });
});
