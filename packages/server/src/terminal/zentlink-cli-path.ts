import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve as resolvePath } from "node:path";

// Where the Zentlink CLI lives, for the PATH entry and ZENTLINK_HOOK_CLI every terminal gets. Kept
// apart from terminal.ts so the daemon can resolve it without loading node-pty.

const require = createRequire(import.meta.url);
const ZENTLINK_CLI_BIN_ENTRY = "@getzentlink/cli/bin/zentlink";

export function resolveExternalProcessPath(filePath: string): string {
  return filePath.replace(/\.asar(?=[/\\]|$)/, ".asar.unpacked");
}

export function resolveZentlinkCliBinDir(): string | null {
  const cliExecutable = resolveZentlinkCliExecutablePath();
  return cliExecutable ? dirname(cliExecutable) : null;
}

export function resolveZentlinkCliExecutablePath(): string | null {
  const configuredCli = process.env.ZENTLINK_CLI?.trim();
  if (configuredCli) {
    return resolvePath(configuredCli);
  }

  const cliEntrypoint = resolveZentlinkCliBinEntrypoint();
  if (!cliEntrypoint) {
    return null;
  }

  const externalCliEntrypoint = resolveExternalProcessPath(cliEntrypoint);
  const npmBinDir = findNpmBinDir(dirname(externalCliEntrypoint));
  if (npmBinDir) {
    const shim = resolveZentlinkCliShim(npmBinDir);
    if (shim) {
      return shim;
    }
  }

  return externalCliEntrypoint;
}

function resolveZentlinkCliBinEntrypoint(): string | null {
  try {
    return require.resolve(ZENTLINK_CLI_BIN_ENTRY);
  } catch {
    return null;
  }
}

function findNpmBinDir(startPath: string): string | null {
  let current = startPath;
  while (true) {
    const candidate = join(current, "node_modules", ".bin");
    if (hasZentlinkCliShim(candidate)) {
      return candidate;
    }

    const parent = dirname(current);
    if (parent === current) {
      return null;
    }
    current = parent;
  }
}

function hasZentlinkCliShim(binDir: string): boolean {
  return resolveZentlinkCliShim(binDir) !== null;
}

function resolveZentlinkCliShim(binDir: string): string | null {
  for (const name of zentlinkCliShimNames()) {
    const candidate = join(binDir, name);
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function zentlinkCliShimNames(): string[] {
  return process.platform === "win32" ? ["zentlink.cmd", "zentlink.exe", "zentlink"] : ["zentlink"];
}
