import type { DaemonClient } from "@getzentlink/client/internal/daemon-client";
import { planTimelineTailFetch } from "./timeline-sync-plan";

interface TimelineReplacementFetch {
  fetchAgentTimeline: DaemonClient["fetchAgentTimeline"];
}

export function requestTimelineReplacement(
  client: TimelineReplacementFetch,
  agentId: string,
): ReturnType<DaemonClient["fetchAgentTimeline"]> {
  return client.fetchAgentTimeline(agentId, planTimelineTailFetch());
}
