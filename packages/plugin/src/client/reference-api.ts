import type {
  ZentlinkApi,
  ZentlinkAgent,
  ZentlinkAgentHandle,
  ZentlinkWorkspace,
  ZentlinkWorkspaceHandle,
  ZentlinkWorkspaceCreateOptions,
} from "@getzentlink/client";
import type { ZentlinkTerminal, ZentlinkTerminalHandle } from "@getzentlink/client";
import type { PluginProjectSnapshot } from "../contracts.js";
import type { AgentRef, ProjectRef, TerminalRef, WorkspaceRef } from "../refs.js";
import type { PluginSidebarViewProps } from "./contracts.js";

export interface PluginProjectHandle {
  readonly ref: ProjectRef;
  open(): void;
  createWorkspace(
    input?: Omit<ZentlinkWorkspaceCreateOptions, "source"> & {
      source?: ZentlinkWorkspaceCreateOptions["source"];
    },
  ): Promise<ZentlinkWorkspaceHandle>;
}
export interface PluginTerminalHandle extends ZentlinkTerminalHandle {
  focus(): void;
}
export interface PluginZentlinkApi extends ZentlinkApi {
  workspaces: Omit<ZentlinkApi["workspaces"], "ref"> & {
    ref(workspace: string | ZentlinkWorkspace | WorkspaceRef): ZentlinkWorkspaceHandle;
  };
  agents: Omit<ZentlinkApi["agents"], "ref"> & {
    ref(agent: string | ZentlinkAgent | AgentRef): ZentlinkAgentHandle;
  };
  projects: ZentlinkApi["projects"] & { ref(project: ProjectRef): PluginProjectHandle };
  terminals: Omit<ZentlinkApi["terminals"], "ref"> & {
    ref(terminal: TerminalRef): PluginTerminalHandle;
    ref(terminal: string | ZentlinkTerminal): ZentlinkTerminalHandle;
  };
}

/** Host adapter; the installation retains its single API identity across every surface. */
export function createPluginReferenceApi(input: {
  zentlink: ZentlinkApi;
  resolveHost(hostId: string): ZentlinkApi;
  readProject(ref: ProjectRef): PluginProjectSnapshot | null;
  navigation: PluginSidebarViewProps["navigation"];
}): PluginZentlinkApi {
  const { zentlink } = input;
  const workspaceRef = zentlink.workspaces.ref;
  const agentRef = zentlink.agents.ref;
  const terminalRef = zentlink.terminals.ref;
  function refWorkspace(workspace: string | ZentlinkWorkspace | WorkspaceRef) {
    if (typeof workspace !== "string" && "hostId" in workspace)
      return input.resolveHost(workspace.hostId).workspaces.ref(workspace.id);
    return workspaceRef(workspace);
  }
  function refAgent(agent: string | ZentlinkAgent | AgentRef) {
    if (typeof agent !== "string" && "hostId" in agent)
      return input.resolveHost(agent.hostId).agents.ref(agent.id);
    return agentRef(agent);
  }
  function terminal(ref: TerminalRef): PluginTerminalHandle;
  function terminal(ref: string | ZentlinkTerminal): ZentlinkTerminalHandle;
  function terminal(ref: TerminalRef | string | ZentlinkTerminal): ZentlinkTerminalHandle {
    if (typeof ref !== "string" && "hostId" in ref) {
      const handle = input.resolveHost(ref.hostId).terminals.ref(ref.id);
      return Object.assign(handle, { focus: () => input.navigation.openTerminal(ref) });
    }
    return terminalRef(ref);
  }
  function project(ref: ProjectRef): PluginProjectHandle {
    return {
      ref,
      open: () => input.navigation.openProject(ref),
      async createWorkspace(options = {}) {
        const snapshot = input.readProject(ref);
        if (!snapshot) throw new Error("Project is no longer available");
        const source = options.source ?? { kind: "directory", path: snapshot.rootPath };
        return input.resolveHost(ref.hostId).workspaces.create({ ...options, source });
      },
    };
  }
  return Object.assign(zentlink, {
    workspaces: Object.assign(zentlink.workspaces, { ref: refWorkspace }),
    agents: Object.assign(zentlink.agents, { ref: refAgent }),
    projects: Object.assign(zentlink.projects, { ref: project }),
    terminals: Object.assign(zentlink.terminals, { ref: terminal }),
  });
}
