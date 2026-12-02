import type { z } from "zod";
import type { ProviderZentlinkToolsPolicy } from "@getzentlink/protocol/provider-config";

export class ZentlinkToolInputError extends Error {
  readonly status = 400;

  constructor(
    message: string,
    readonly issues?: z.ZodError["issues"],
  ) {
    super(message);
    this.name = "ZentlinkToolInputError";
  }
}

export interface ZentlinkToolExecutionContext {
  signal?: AbortSignal;
  sendUpdate?: (update: ZentlinkToolResult) => void;
}

export interface ZentlinkToolResult {
  content: Array<{ type: string; text?: string; [key: string]: unknown }>;
  structuredContent?: unknown;
  isError?: boolean;
}

export interface ZentlinkToolConfig {
  title?: string;
  description?: string;
  inputSchema?: z.ZodRawShape | z.ZodType;
  outputSchema?: z.ZodRawShape;
}

export interface ZentlinkToolDefinition extends ZentlinkToolConfig {
  name: string;
  description: string;
  handler: (input: unknown, context: ZentlinkToolExecutionContext) => Promise<ZentlinkToolResult>;
}

export interface ZentlinkToolCatalog {
  tools: ReadonlyMap<string, ZentlinkToolDefinition>;
  getTool(name: string): ZentlinkToolDefinition | undefined;
  executeTool(
    name: string,
    input: unknown,
    context?: ZentlinkToolExecutionContext,
  ): Promise<ZentlinkToolResult>;
}

export interface ZentlinkToolRuntimeContext {
  callerAgentId?: string;
  zentlinkToolPolicy?: ProviderZentlinkToolsPolicy;
  enableVoiceTools?: boolean;
  voiceOnly?: boolean;
}

export type ZentlinkToolCatalogFactory = (
  context: ZentlinkToolRuntimeContext,
) => ZentlinkToolCatalog | Promise<ZentlinkToolCatalog>;
