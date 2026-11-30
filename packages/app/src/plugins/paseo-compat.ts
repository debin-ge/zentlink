// COMPAT(paseoPlugins): added in v0.16.0-beta.2, remove after 2027-11-29. Plugins written for
// upstream Paseo read the host API as `client.paseo`. Zentic keeps the same API as `zentic`.

/** Adds `paseo` as a read-only, non-enumerable alias of `zentic` to a plugin client context. */
export function withPaseoAlias<Context extends { zentic: unknown }>(context: Context): Context {
  Object.defineProperty(context, "paseo", {
    get: () => context.zentic,
    enumerable: false,
    configurable: true,
  });
  return context;
}
