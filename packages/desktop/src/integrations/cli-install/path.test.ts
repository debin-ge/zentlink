import { describe, expect, it } from "vitest";
import { createRequire } from "node:module";
import path from "node:path";
import { resolveCliInstallSourcePath, resolveCliShimPath } from "./path";

describe("cli-install-path", () => {
  it("uses the bundled shim for packaged macOS installs", () => {
    expect(
      resolveCliInstallSourcePath({
        platform: "darwin",
        isPackaged: true,
        executablePath: "/Applications/Zentlink.app/Contents/MacOS/Zentlink",
        shimPath: "/Applications/Zentlink.app/Contents/Resources/bin/zentlink",
      }),
    ).toBe("/Applications/Zentlink.app/Contents/Resources/bin/zentlink");
  });

  it("prefers the original AppImage path on linux", () => {
    expect(
      resolveCliInstallSourcePath({
        platform: "linux",
        isPackaged: true,
        executablePath: "/tmp/.mount_zentlink123/zentlink",
        shimPath: "/tmp/.mount_zentlink123/resources/bin/zentlink",
        appImagePath: "/home/user/Applications/Zentlink.AppImage",
      }),
    ).toBe("/home/user/Applications/Zentlink.AppImage");
  });

  it("uses the bundled shim for packaged linux installs outside an AppImage", () => {
    expect(
      resolveCliInstallSourcePath({
        platform: "linux",
        isPackaged: true,
        executablePath: "/opt/Zentlink/Zentlink",
        shimPath: "/opt/Zentlink/resources/bin/zentlink",
      }),
    ).toBe("/opt/Zentlink/resources/bin/zentlink");
  });

  it("falls back to the shim on windows and in development", () => {
    expect(
      resolveCliInstallSourcePath({
        platform: "win32",
        isPackaged: true,
        executablePath: "C:\\Users\\user\\AppData\\Local\\Programs\\Zentlink\\Zentlink.exe",
        shimPath:
          "C:\\Users\\user\\AppData\\Local\\Programs\\Zentlink\\resources\\bin\\zentlink.cmd",
      }),
    ).toBe("C:\\Users\\user\\AppData\\Local\\Programs\\Zentlink\\resources\\bin\\zentlink.cmd");

    expect(
      resolveCliInstallSourcePath({
        platform: "linux",
        isPackaged: false,
        executablePath: "/opt/Zentlink/zentlink",
        shimPath: "/opt/Zentlink/resources/bin/zentlink",
      }),
    ).toBe("/opt/Zentlink/resources/bin/zentlink");
  });
});

describe("CLI executable selection", () => {
  const resolveWorkspaceCli = () =>
    createRequire(import.meta.url).resolve("@getzentlink/cli/bin/zentlink");

  it("uses the workspace CLI for an unpackaged Electron launcher", () => {
    expect(
      resolveCliShimPath({
        platform: "linux",
        isPackaged: false,
        executablePath: "/nix/store/electron/bin/electron",
        resolveWorkspaceCli,
      }),
    ).toBe(resolveWorkspaceCli());
  });

  it("uses the application shim for a packaged launcher", () => {
    expect(
      resolveCliShimPath({
        platform: "linux",
        isPackaged: true,
        executablePath: "/opt/Zentlink/zentlink",
        resolveWorkspaceCli,
      }),
    ).toBe(path.join("/opt/Zentlink", "resources", "bin", "zentlink"));
    expect(
      resolveCliShimPath({
        platform: "darwin",
        isPackaged: true,
        executablePath: "/Applications/Zentlink.app/Contents/MacOS/Zentlink",
        resolveWorkspaceCli,
      }),
    ).toBe(path.join("/Applications/Zentlink.app", "Contents", "Resources", "bin", "zentlink"));
  });
});
