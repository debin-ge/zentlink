import type { ToolCallDetail } from "../agent-types.js";
import { getZentlinkToolLeafName, isZentlinkToolName } from "../tool-name-normalization.js";
import { getZentlinkToolEntry, ZENTLINK_TOOL_CATALOG, type ZentlinkToolName } from "./catalog.js";
import { toSummaryText } from "./summary-text.js";

export { buildAgentMessageDisplay, type AgentMessageDisplay } from "./agent-message.js";
export {
  buildZentlinkToolDetailSections,
  type ZentlinkToolDetailField,
  type ZentlinkToolDetailSection,
} from "./detail-sections.js";
export { MAX_SUMMARY_CHARS } from "./summary-text.js";
export type { ZentlinkToolName };

export interface ZentlinkToolDisplayInput {
  toolName: string;
  detail: ToolCallDetail;
  /** Title of the agent named by the call's `agentId`, when the caller knows it. */
  targetAgentTitle?: string;
}

export interface ZentlinkToolDisplay {
  displayName: string;
  summary?: string;
}

export const ZENTLINK_TOOL_NAMES = Object.keys(
  ZENTLINK_TOOL_CATALOG,
) as readonly ZentlinkToolName[];

/** Returns null for tools outside the Zentlink namespace. */
export function buildZentlinkToolDisplay(
  input: ZentlinkToolDisplayInput,
): ZentlinkToolDisplay | null {
  // Canonical details own internal lifecycle rows such as worktree setup.
  if (input.detail.type !== "unknown") return null;
  const leafName = zentlinkLeafName(input.toolName);
  if (!leafName) return null;
  const entry = getZentlinkToolEntry(leafName);
  if (!entry) return { displayName: humanizeLeafName(leafName) };

  const toolInput = readToolInput(input.detail);
  const targetAgent = input.targetAgentTitle ?? readString(toolInput.agentId);
  const summary = formatContext(entry.context?.(toolInput, targetAgent));
  return { displayName: entry.label, ...(summary ? { summary } : {}) };
}

/** A semantic action label for summaries, sharing the tool presentation catalog. */
export function getZentlinkToolActionLabel(toolName: string): string | null {
  const leafName = zentlinkLeafName(toolName);
  if (!leafName) return null;
  return getZentlinkToolEntry(leafName)?.completedLabel ?? humanizeLeafName(leafName);
}

/** The agent a Zentlink call acts on, so callers can resolve its title. */
export function getZentlinkToolTargetAgentId(
  toolName: string,
  detail: ToolCallDetail | undefined,
): string | null {
  if (!detail || !zentlinkLeafName(toolName)) return null;
  return readString(readToolInput(detail).agentId) ?? null;
}

function zentlinkLeafName(toolName: string): string | null {
  if (isZentlinkToolName(toolName)) return getZentlinkToolLeafName(toolName);
  const normalized = toolName.trim().toLowerCase();
  return normalized.startsWith("zentlink_") && !normalized.startsWith("zentlink__")
    ? normalized.slice("zentlink_".length)
    : null;
}

function readToolInput(detail: ToolCallDetail): Readonly<Record<string, unknown>> {
  if (detail.type !== "unknown") return {};
  const value = detail.input;
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function formatContext(value: unknown): string | undefined {
  if (typeof value === "string") return toSummaryText(value);
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    const [first, ...rest] = value;
    const head = typeof first === "string" ? toSummaryText(first) : undefined;
    if (!head) return undefined;
    return rest.length > 0 ? `${head} +${rest.length}` : head;
  }
  return undefined;
}

function humanizeLeafName(leafName: string): string {
  const sentence = leafName
    .replace(/[._-]+/g, " ")
    .trim()
    .toLowerCase();
  return `${sentence[0]?.toUpperCase() ?? ""}${sentence.slice(1)}`;
}
