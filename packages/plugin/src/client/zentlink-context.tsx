import type { PluginZentlinkApi } from "./reference-api.js";
import { createContext, useContext, type ReactNode } from "react";

const ZentlinkApiContext = createContext<PluginZentlinkApi | null>(null);

export function useZentlinkContextValue(): PluginZentlinkApi | null {
  return useContext(ZentlinkApiContext);
}

export function ZentlinkApiProvider({
  children,
  zentlink,
}: {
  children: ReactNode;
  zentlink: PluginZentlinkApi;
}) {
  return <ZentlinkApiContext.Provider value={zentlink}>{children}</ZentlinkApiContext.Provider>;
}

export function useZentlink(): PluginZentlinkApi {
  const zentlink = useZentlinkContextValue();
  if (!zentlink) throw new Error("useZentlink must run inside a contributed plugin surface");
  return zentlink;
}
