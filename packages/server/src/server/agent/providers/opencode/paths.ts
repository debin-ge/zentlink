import path from "node:path";

import { resolveZentlinkHome } from "../../../zentlink-home.js";

const OPENCODE_HOME_DIRNAME = "opencode-home";

export function resolveOpenCodeHomeDir(env: NodeJS.ProcessEnv = process.env): string {
  return path.join(resolveZentlinkHome(env), OPENCODE_HOME_DIRNAME);
}
