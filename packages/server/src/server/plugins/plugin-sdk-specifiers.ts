// These entries are supplied by the host and remain external in author bundles.
export const PLUGIN_CLIENT_ONLY_SDK_SPECIFIERS = [
  "@getzentlink/plugin/client",
  "@getzentlink/plugin/client/ui",
  // COMPAT(pluginReactNativeEntrypoint): added in v0.13.0, remove after 2027-04-20
  "@getzentlink/plugin/client/react-native",
] as const;

const PLUGIN_SERVER_ONLY_SDK_SPECIFIERS = [
  "@getzentlink/plugin/server",
  "@getzentlink/plugin/server/provider",
  "@getzentlink/plugin/server/usage",
  "@getzentlink/plugin/server/acp",
] as const;

export const PLUGIN_SDK_SPECIFIERS = [
  "@getzentlink/plugin",
  ...PLUGIN_SERVER_ONLY_SDK_SPECIFIERS,
  ...PLUGIN_CLIENT_ONLY_SDK_SPECIFIERS,
] as const;

export function isPluginClientOnlySdkSpecifier(name: string): boolean {
  return (PLUGIN_CLIENT_ONLY_SDK_SPECIFIERS as readonly string[]).includes(name);
}

export function isPluginServerOnlySdkSpecifier(name: string): boolean {
  return (PLUGIN_SERVER_ONLY_SDK_SPECIFIERS as readonly string[]).includes(name);
}

// COMPAT(paseoPlugins): added in v0.16.0-beta.2, remove after 2027-11-29. Plugins written for
// upstream Paseo import its SDK package. The compiler rewrites those imports to the Zentlink SDK,
// which keeps the same entry points and exports under the Zentlink name.
const PASEO_SDK_PACKAGE = "@getpaseo/plugin";

/** The Zentlink SDK specifier for a Paseo SDK import; every other specifier is returned unchanged. */
export function canonicalPluginSdkSpecifier(specifier: string): string {
  if (specifier !== PASEO_SDK_PACKAGE && !specifier.startsWith(`${PASEO_SDK_PACKAGE}/`))
    return specifier;
  return `@getzentlink/plugin${specifier.slice(PASEO_SDK_PACKAGE.length)}`;
}
