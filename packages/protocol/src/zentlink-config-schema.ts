import { z } from "zod";

const TCP_PORT_RANGE_PATTERN = /^(\d{1,5})-(\d{1,5})$/;

export const ZentlinkServicePortAllocationSchema = z
  .object({
    range: z.string().trim().regex(TCP_PORT_RANGE_PATTERN).optional(),
    portScript: z.string().trim().min(1).optional(),
  })
  .strict()
  .refine(
    (value) => value.range !== undefined || value.portScript !== undefined,
    "Expected range or portScript",
  )
  .refine((value) => {
    if (!value.range) return true;
    const match = TCP_PORT_RANGE_PATTERN.exec(value.range);
    if (!match) return false;
    const start = Number(match[1]);
    const end = Number(match[2]);
    return start >= 1 && end <= 65_535 && start <= end;
  }, "Expected an inclusive TCP port range from 1-65535");

export function normalizeLifecycleCommands(commands: unknown): string[] {
  if (typeof commands === "string") {
    return commands.trim().length > 0 ? [commands] : [];
  }
  if (!Array.isArray(commands)) {
    return [];
  }
  return commands.filter((command): command is string => {
    return typeof command === "string" && command.trim().length > 0;
  });
}

export const ZentlinkLifecycleCommandRawSchema = z.union([z.string(), z.array(z.string())]);

export const ZentlinkScriptEntryRawSchema = z
  .object({
    type: z.unknown().optional(),
    command: z.unknown().optional(),
    port: z.unknown().optional(),
  })
  .passthrough();

export const ZentlinkWorktreeConfigRawSchema = z
  .object({
    setup: ZentlinkLifecycleCommandRawSchema.optional(),
    teardown: ZentlinkLifecycleCommandRawSchema.optional(),
    terminals: z.unknown().optional(),
    servicePorts: ZentlinkServicePortAllocationSchema.optional(),
  })
  .passthrough();

export const ZentlinkMetadataGenerationEntrySchema = z
  .object({
    instructions: z.string().optional(),
  })
  .passthrough()
  .catch({});

export const ZentlinkMetadataGenerationSchema = z
  .object({
    title: ZentlinkMetadataGenerationEntrySchema.optional(),
    branchName: ZentlinkMetadataGenerationEntrySchema.optional(),
    commitMessage: ZentlinkMetadataGenerationEntrySchema.optional(),
    pullRequest: ZentlinkMetadataGenerationEntrySchema.optional(),
  })
  // COMPAT(projectMetadataAgentTitle): `agentTitle` project metadata prompts were removed
  // in v0.1.96; keep legacy zentlink.json parseable until 2026-12-16.
  .passthrough()
  .catch({});

export const ZentlinkConfigRawSchema = z
  .object({
    worktree: ZentlinkWorktreeConfigRawSchema.optional(),
    scripts: z.record(z.string(), ZentlinkScriptEntryRawSchema).optional(),
    metadataGeneration: ZentlinkMetadataGenerationSchema.optional(),
  })
  .passthrough();

export const WorktreeConfigSchema = ZentlinkWorktreeConfigRawSchema.extend({
  setup: z.unknown().optional().transform(normalizeLifecycleCommands),
  teardown: z.unknown().optional().transform(normalizeLifecycleCommands),
})
  .passthrough()
  .catch({ setup: [], teardown: [] });

export const ScriptEntrySchema = ZentlinkScriptEntryRawSchema.catch({});

export const ZentlinkConfigSchema = ZentlinkConfigRawSchema.extend({
  worktree: WorktreeConfigSchema.optional(),
  scripts: z.record(z.string(), ScriptEntrySchema).optional().catch({}),
  metadataGeneration: ZentlinkMetadataGenerationSchema.optional(),
})
  .passthrough()
  .catch({});

export const ZentlinkConfigRevisionSchema = z.object({
  mtimeMs: z.number(),
  size: z.number(),
});

export const ProjectConfigRpcErrorSchema = z.discriminatedUnion("code", [
  z.object({ code: z.literal("project_not_found") }),
  z.object({ code: z.literal("invalid_project_config") }),
  z.object({
    code: z.literal("stale_project_config"),
    currentRevision: ZentlinkConfigRevisionSchema.nullable(),
  }),
  z.object({ code: z.literal("write_failed") }),
]);

export type ZentlinkScriptEntryRaw = z.infer<typeof ZentlinkScriptEntryRawSchema>;
export type ZentlinkMetadataGenerationEntry = z.infer<typeof ZentlinkMetadataGenerationEntrySchema>;
export type ZentlinkMetadataGeneration = z.infer<typeof ZentlinkMetadataGenerationSchema>;
export type ZentlinkServicePortAllocation = z.infer<typeof ZentlinkServicePortAllocationSchema>;
export type ZentlinkConfigRaw = z.infer<typeof ZentlinkConfigRawSchema>;
export type ZentlinkConfig = z.infer<typeof ZentlinkConfigSchema>;
export type ZentlinkConfigRevision = z.infer<typeof ZentlinkConfigRevisionSchema>;
export type ProjectConfigRpcError = z.infer<typeof ProjectConfigRpcErrorSchema>;
