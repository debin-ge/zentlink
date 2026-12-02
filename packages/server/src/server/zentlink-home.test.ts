import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, test } from "vitest";

import { resolveZentlinkHome } from "./zentlink-home.js";
describe("resolveZentlinkHome", () => {
  test("resolves ZENTLINK_HOME without creating it", () => {
    const parent = mkdtempSync(path.join(tmpdir(), "zentlink-home-parent-"));
    const zentlinkHome = path.join(parent, "home");
    try {
      expect(resolveZentlinkHome({ ZENTLINK_HOME: zentlinkHome })).toBe(zentlinkHome);
      expect(existsSync(zentlinkHome)).toBe(false);
    } finally {
      rmSync(parent, { recursive: true, force: true });
    }
  });
});
