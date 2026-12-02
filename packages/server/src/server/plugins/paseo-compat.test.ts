import { describe, expect, it } from "vitest";
import { paseoEnvironmentAliases, withPaseoAlias } from "./paseo-compat.js";

describe("Paseo plugin compatibility", () => {
  it("exposes the zentlink API as paseo without adding an enumerable key", () => {
    const zentlink = { agents: {} };
    const context = withPaseoAlias({ zentlink, signal: new AbortController().signal });
    expect(Reflect.get(context, "paseo")).toBe(zentlink);
    expect(Object.keys(context)).toEqual(["zentlink", "signal"]);
    const { paseo } = context as typeof context & { paseo: unknown };
    expect(paseo).toBe(zentlink);
  });

  it("mirrors ZENTLINK_* variables and sets PASEO_HOME to the Zentlink home", () => {
    expect(
      paseoEnvironmentAliases(
        { ZENTLINK_PASSWORD_FILE: "/run/secret", ZENTLINK_LISTEN: "127.0.0.1:6767", PATH: "/bin" },
        "/home/user/.zentlink",
      ),
    ).toEqual({
      PASEO_HOME: "/home/user/.zentlink",
      PASEO_PASSWORD_FILE: "/run/secret",
      PASEO_LISTEN: "127.0.0.1:6767",
    });
  });

  it("keeps a PASEO_* variable the daemon was started with", () => {
    expect(
      paseoEnvironmentAliases(
        { ZENTLINK_HOME: "/srv/zentlink", PASEO_HOME: "/srv/paseo" },
        "/srv/zentlink",
      ),
    ).toEqual({});
  });
});
