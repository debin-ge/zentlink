import { defaultWebSocketFactory } from "@getzentlink/client/internal/daemon-client-websocket-transport";
import type { WebSocketFactory } from "@getzentlink/client/internal/daemon-client-transport-types";

export function createAppWebSocketFactory(): WebSocketFactory {
  return defaultWebSocketFactory;
}
