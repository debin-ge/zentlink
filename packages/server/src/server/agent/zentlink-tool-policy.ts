import type { ProviderZentlinkToolsPolicy } from "@getzentlink/protocol/provider-config";

interface ProviderZentlinkToolSettings {
  zentlinkTools?: ProviderZentlinkToolsPolicy;
}

export function resolveZentlinkToolPolicy(
  providerId: string,
  providerSettings: Readonly<Record<string, ProviderZentlinkToolSettings>> | undefined,
): ProviderZentlinkToolsPolicy | undefined {
  return providerSettings?.[providerId]?.zentlinkTools;
}

export function isZentlinkToolEnabled(
  policy: ProviderZentlinkToolsPolicy | undefined,
  toolName: string,
): boolean {
  if (toolName === "speak") {
    return true;
  }
  if (!isZentlinkToolPolicyEnabled(policy)) {
    return false;
  }
  return !policy?.disabledTools?.includes(toolName);
}

export function isZentlinkToolPolicyEnabled(
  policy: ProviderZentlinkToolsPolicy | undefined,
): boolean {
  return policy?.enabled !== false;
}
