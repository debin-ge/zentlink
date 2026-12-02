// COMPAT(paseoPlugins): added in v0.16.0-beta.2, remove after 2027-11-29. Plugins written for
// upstream Paseo read the host API as `paseo` and their environment as `PASEO_*`. Zentlink keeps
// the same API under the Zentlink name, so these aliases are enough for such plugins to run.

/** Adds `paseo` as a read-only, non-enumerable alias of `zentlink` to a plugin handler context. */
export function withPaseoAlias<Context extends { zentlink: unknown }>(context: Context): Context {
  Object.defineProperty(context, "paseo", {
    get: () => context.zentlink,
    enumerable: false,
    configurable: true,
  });
  return context;
}

/**
 * `PASEO_*` copies of the `ZENTLINK_*` variables a plugin process inherits, plus `PASEO_HOME`, which
 * Paseo plugins read to find daemon state and would otherwise default to `~/.paseo`.
 * A `PASEO_*` variable the daemon was started with is kept.
 */
export function paseoEnvironmentAliases(
  environment: NodeJS.ProcessEnv,
  zentlinkHome: string,
): Record<string, string> {
  const aliases: Record<string, string> = { PASEO_HOME: zentlinkHome };
  for (const [name, value] of Object.entries(environment)) {
    if (value !== undefined && name.startsWith("ZENTLINK_"))
      aliases[`PASEO_${name.slice("ZENTLINK_".length)}`] = value;
  }
  for (const name of Object.keys(aliases)) {
    if (environment[name] !== undefined) delete aliases[name];
  }
  return aliases;
}
