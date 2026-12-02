// COMPAT(paseoPlugins): added in v0.16.0-beta.2, remove after 2027-11-29. Plugins written for
// upstream Paseo read the host API as `client.paseo`. Zentlink keeps the same API as `zentlink`.

/** Adds `paseo` as a read-only, non-enumerable alias of `zentlink` to a plugin client context. */
export function withPaseoAlias<Context extends { zentlink: unknown }>(context: Context): Context {
  Object.defineProperty(context, "paseo", {
    get: () => context.zentlink,
    enumerable: false,
    configurable: true,
  });
  return context;
}
