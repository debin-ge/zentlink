import { describe, expect, it } from "vitest";
import { paseoEnvironmentAliases, withPaseoAlias } from "./paseo-compat.js";

describe("Paseo plugin compatibility", () => {
  it("exposes the zentic API as paseo without adding an enumerable key", () => {
    const zentic = { agents: {} };
    const context = withPaseoAlias({ zentic, signal: new AbortController().signal });
    expect(Reflect.get(context, "paseo")).toBe(zentic);
    expect(Object.keys(context)).toEqual(["zentic", "signal"]);
    const { paseo } = context as typeof context & { paseo: unknown };
    expect(paseo).toBe(zentic);
  });

  it("mirrors ZENTIC_* variables and sets PASEO_HOME to the Zentic home", () => {
    expect(
      paseoEnvironmentAliases(
        { ZENTIC_PASSWORD_FILE: "/run/secret", ZENTIC_LISTEN: "127.0.0.1:6767", PATH: "/bin" },
        "/home/user/.zentic",
      ),
    ).toEqual({
      PASEO_HOME: "/home/user/.zentic",
      PASEO_PASSWORD_FILE: "/run/secret",
      PASEO_LISTEN: "127.0.0.1:6767",
    });
  });

  it("keeps a PASEO_* variable the daemon was started with", () => {
    expect(
      paseoEnvironmentAliases(
        { ZENTIC_HOME: "/srv/zentic", PASEO_HOME: "/srv/paseo" },
        "/srv/zentic",
      ),
    ).toEqual({});
  });
});
