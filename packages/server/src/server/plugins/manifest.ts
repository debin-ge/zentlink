import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { PluginIdSchema, PluginRequirementsSchema } from "@getzentlink/protocol/messages";
import { validatePluginRequirements } from "@getzentlink/protocol/plugin-requirements";

const MANIFEST_FILENAME = "zentlink-plugin.json";
// COMPAT(paseoPlugins): added in v0.16.0-beta.2, remove after 2027-11-29. Plugins written for
// upstream Paseo ship this manifest and declare `requirements.paseo`; Zentlink installs them unchanged.
const PASEO_MANIFEST_FILENAME = "paseo-plugin.json";
const PluginBuildCommandSchema = z
  .array(z.string().refine((argument) => argument.trim().length > 0))
  .min(1);
// Manifest asset paths use forward slashes and stay inside the plugin package.
const PluginAssetPathSchema = z
  .string()
  .min(1)
  .refine(
    (value) =>
      value === value.trim() &&
      !value.startsWith("/") &&
      !/[\\:?#\p{Cc}]/u.test(value) &&
      !value.split("/").includes("..") &&
      !value.endsWith("/") &&
      value.split("/").at(-1) !== ".",
    "Expected a relative file path inside the plugin package",
  );
const PluginManifestSchema = z.object({
  id: PluginIdSchema,
  name: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).optional(),
  icon: PluginAssetPathSchema.refine(
    (value) => /\.png$/i.test(value),
    "Expected a relative path to a PNG",
  ).optional(),
  media: z.array(z.union([PluginAssetPathSchema, z.url({ protocol: /^https$/ })])).optional(),
  // A misspelled requirement must not silently disable compatibility checks.
  requirements: PluginRequirementsSchema.strict().optional(),
  build: z.array(PluginBuildCommandSchema).min(1).optional(),
});

export type PluginManifest = z.infer<typeof PluginManifestSchema>;

async function isFile(file: string): Promise<boolean> {
  const info = await stat(file).catch(() => null);
  return info?.isFile() ?? false;
}

/**
 * A Paseo manifest's `requirements.paseo` is a range over the same version line Zentlink forked
 * from, so it becomes `requirements.zentlink`. Any other key is left for the strict schema to reject.
 */
function fromPaseoManifest(raw: unknown): unknown {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return raw;
  const manifest = raw as Record<string, unknown>;
  const requirements = manifest.requirements;
  if (!requirements || typeof requirements !== "object" || Array.isArray(requirements)) return raw;
  const { paseo, ...rest } = requirements as Record<string, unknown>;
  if (paseo === undefined) return raw;
  return { ...manifest, requirements: { zentlink: paseo, ...rest } };
}

export async function readPluginManifest(directory: string): Promise<PluginManifest> {
  const manifestPath = path.join(directory, MANIFEST_FILENAME);
  const paseoManifestPath = path.join(directory, PASEO_MANIFEST_FILENAME);
  let raw: unknown;
  if (await isFile(manifestPath)) {
    raw = JSON.parse(await readFile(manifestPath, "utf8"));
  } else if (await isFile(paseoManifestPath)) {
    raw = fromPaseoManifest(JSON.parse(await readFile(paseoManifestPath, "utf8")));
  } else {
    throw new Error(`Plugin manifest is missing: ${manifestPath}`);
  }
  const manifest = PluginManifestSchema.parse(raw);
  validatePluginRequirements(manifest.requirements);
  return manifest;
}
