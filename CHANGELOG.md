# Changelog

## 0.16.0-beta.5 - 2026-12-04

- **Background tasks:** Zentlink now shows the background tasks an agent is running, such as shells and monitors, above the composer, with a Stop button for each. Works with Claude Code, Codex and OpenCode v2. (by [@fxlelouarn](https://github.com/fxlelouarn))
- **Plugin sidebar views:** A plugin can replace the sidebar's content with its own layout of workspaces, agents, projects and terminals across every connected host. Pick the view per device under Settings → Sidebar; Zentlink's sidebar header and footer stay in place.
- **Plugin composer controls:** Plugins can add their own controls to the composer, and read and set its prompt, attachments, provider, model, mode and thinking. They can also put the cursor in any agent's composer, add items to New workspace, and store their own metadata on agents and workspaces.
- **Faster diff loading:** Opening Changes shows the file tree right away while file contents load. Large diffs arrive in batches, so the rest of the app keeps responding while they load, and diffs take priority over the daemon's background worktree scans.
- **Polish:** The chat stays still when a turn ends, and returning to a chat that has not changed shows it as it is with no refresh. Tool rows show their final title and icon from the first frame, the context window popover opens with usage already loaded, and sidebar hover cards open one at a time.
- **Rebuilt mobile chat timeline:** The chat timeline on iOS and Android was rebuilt. Expanding or collapsing a turn summary, todo card or tool-call group keeps the line you tapped in place, and on Android so do Show more, Show less and plan cards.
- **Keyboard shortcuts on mobile:** With a keyboard connected, iPad and Android now run the same shortcuts as desktop, including your custom bindings. Shortcut hints and Settings → Shortcuts appear when a keyboard is detected. Shortcuts also work in narrow desktop and browser windows. (by [@jeroenfrenken](https://github.com/jeroenfrenken), [@lstroud](https://github.com/lstroud))
- **Touch-sized tablet controls:** On iPad and other touch-screen devices, the wide layout now has touch-sized buttons, rows and bars. The composer toolbar folds its controls into the model menu when space runs out, and swiping right on the workspace reveals a collapsed sidebar as an overlay. (by [@zeyugao](https://github.com/zeyugao))
- **Undo workspace archive:** Archiving a workspace in the app now shows a "Workspace archived" toast for six seconds. Undo, or Cmd/Ctrl+Z, restores the workspace with its tabs and agents. On desktop, sidebar workspace rows also get an archive button on hover.
- **Fewer reconnects on return:** Returning to the app keeps a working connection, including one in the middle of a large response, and reconnects once when it has to. On a host with several saved connections, Zentlink stays on the one that works.

### Added

- Added a Change base picker in Changes for worktree workspaces, so diffs, the commit list and Git actions can use another branch (by [@Myasuka](https://github.com/Myasuka))
- Added links for issue and pull request references such as `#123` and `owner/repo#123` in agent replies, plans, the pull request panel and file previews, for GitHub, GitLab, Gitea, Forgejo and Codeberg
- Added iPhone Duo layout support: workspace actions sit in the system vertical bar, and the sidebar and workspace split on either side of the fold (by [@zeyugao](https://github.com/zeyugao))
- Added fx as a provider you can add from the provider catalog in Settings → Hosts → Providers
- Added background agents: an agent or plugin can create a helper with `background: true` that opens no tab, sends no notification and stays out of the sidebar and default agent lists
- Added syntax highlighting for Terraform and HCL files (`.tf`, `.tfvars`, `.hcl`)
- Added `ZENTLINK_WORKSPACE_ID` to each agent's environment so an agent can identify, rename or archive its own workspace (by [@DTTerastar](https://github.com/DTTerastar))
- Added a Privacy policy link to Settings → About

### Changed

- Changed opening a workspace to restore the tab you left instead of jumping to the agent that needs attention
- Changed question cards so picking an option no longer advances automatically; continue with Next or Submit
- Changed the slash command menu to show loading and error states with Retry, and to stop selecting `/exit` by default
- Changed the workspace header and tabs to switch to compact controls when Explorer or a split pane narrows the workspace (by [@zeyugao](https://github.com/zeyugao))
- Changed sending a message to a Pi agent whose process has exited to fail immediately with an instruction to reload the agent
- Changed Rename workspace in the sidebar on desktop and wide web layouts to edit the title in place instead of opening a dialog
- Changed What's new and the website changelog to show a release's highlights first, with the full list behind Show all changes

### Fixed

- Fixed the working indicator disappearing when returning to a chat whose agent finished while you were away
- Fixed chats with short collapsed turns opening with empty space until you scrolled
- Fixed Collapse turns hiding an earlier reply inside a later turn's summary line after an idle Claude, Codex or OpenCode agent was resumed
- Fixed the missing space between a prompt and the reply or collapsed-turn summary line below it
- Fixed a long user message showing without its fade and Show more for one frame when a chat opened
- Fixed Markdown tables showing as literal pipes when written directly below a paragraph with no blank line (by [@ragokan](https://github.com/ragokan), [@suk-6](https://github.com/suk-6), [@thsrite](https://github.com/thsrite))
- Fixed linked badge images that share a line with text rendering as full-width blocks on web and desktop
- Fixed View diagram opening fullscreen instead of returning to the inline Mermaid diagram after View source (by [@luoph](https://github.com/luoph))
- Fixed mouse-wheel scrolling running in the opposite direction in chats on Android (by [@sjeon87](https://github.com/sjeon87))
- Fixed unsent composer text and attachments being deleted when an agent tab was closed
- Fixed pasting text with hyperlinks into the composer dropping the link URLs; links now paste as Markdown
- Fixed the composer losing focus after clicking Send with a mouse
- Fixed the composer resting 50pt above the bottom edge on iPhone (by [@zeyugao](https://github.com/zeyugao))
- Fixed Add host sending you to Settings from the sidebar and New workspace
- Fixed a failed agent's red dot and Failed grouping staying in the sidebar after opening the agent or choosing Mark as read
- Fixed a workspace's unread indicator staying on after it was cleared while the agent's runtime was closed
- Fixed unarchiving a workspace not restoring the agents that were archived with it
- Fixed the context window popover closing by itself whenever the chat scrolled during a streaming reply (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed the sidebar usage summary updating only when Usage was opened (by [@ragokan](https://github.com/ragokan))
- Fixed tooltips and menus above their trigger briefly covering it on Android when their content grew after opening
- Fixed History showing "Could not load history" after reloading the web app on the History screen
- Fixed section links in an HTML file preview replacing the preview with the Zentlink app instead of scrolling within the file (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed Files Refresh leaving a newly created file hidden when its folder was collapsed during the refresh (by [@hadan8977](https://github.com/hadan8977))
- Fixed the branch switcher showing "No branches found" while branches are still loading or after the request fails
- Fixed commit history showing a doubled slash, no rename status and no diff for a file moved up a directory (by [@hadan8977](https://github.com/hadan8977))
- Fixed a merged pull request disappearing from its workspace when the checkout was behind the pull request's head
- Fixed workspace Git watchers staying in fallback polling after a watcher setup timeout
- Fixed abandoned connections staying open for up to 45 seconds after the web or desktop app reconnected
- Fixed a connection routed through another host closing with "The receiving client cannot keep up with host output" while fetching a very large timeline
- Fixed a connected host staying in error after it was updated to a supported version (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed handshake retries and a once-per-second `relay_e2ee_channel_error` warning continuing after a connection attempt to an unreachable host had timed out
- Fixed app diagnostics reporting `Last online: never` for a host that had connected and then disconnected
- Fixed shell commands started by a Codex turn continuing to run after the turn is stopped or interrupted (by [@thomasvan](https://github.com/thomasvan))
- Fixed Claude turns that stop on an API error, such as a session limit or an invalid API key, being reported as completed instead of failed (by [@RRD-dev](https://github.com/RRD-dev), [@luoph](https://github.com/luoph))
- Fixed Claude processes staying in memory until the daemon restarted when an idle chat was reopened without sending a prompt (by [@Brandon168](https://github.com/Brandon168))
- Fixed Claude agents not resuming after a graceful daemon stop or restart when agent recovery is turned on (by [@babo-jeonguk](https://github.com/babo-jeonguk))
- Fixed the effort control missing in the composer for Claude models that come from Claude's `settings.json` (by [@ragokan](https://github.com/ragokan), [@yahao123](https://github.com/yahao123))
- Fixed importing a Claude session failing with `Invalid string length` when its transcript is very large (by [@qwist1233-cpu](https://github.com/qwist1233-cpu))
- Fixed Claude turns that end at the maximum-turn limit losing their final token counts and cost
- Fixed Codex "Apply file changes" approvals showing no file name or diff before you accept (by [@ragokan](https://github.com/ragokan))
- Fixed the timeline showing only the first file's diff when Codex edits several files in one patch (by [@ragokan](https://github.com/ragokan))
- Fixed Codex session discovery and startup intermittently failing with a SQLite initialization error when several Codex operations start at once (by [@colonelpanic8](https://github.com/colonelpanic8), [@michaelmwu](https://github.com/michaelmwu))
- Fixed Codex reconnect attempts and warnings not appearing in the timeline (by [@whatamelon](https://github.com/whatamelon))
- Fixed OpenCode conversations that were mid-turn during a daemon restart showing idle and ignoring Stop
- Fixed OpenCode being told you declined a tool call when you sent a message while its approval was pending
- Fixed reopened Pi conversations missing the messages from before a context compaction
- Fixed archived Pi chats failing to open with `spawn pi ENOENT` after their working folder was removed (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed reading an archived Pi chat leaving a Pi process running when idle runtime cleanup is disabled (by [@rylwin](https://github.com/rylwin))
- Fixed resumed pi-subagents runs missing from the Subagents track (by [@xxachangxx](https://github.com/xxachangxx))
- Fixed a prompt sent to an ACP agent whose process has exited staying in running forever instead of failing with an error (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed an ACP agent staying stuck on "waiting for permission" after it abandoned an approval request and ended its turn (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed changing the mode of an ACP agent failing with `invalid_params` after the agent sends a config update (by [@a-sh](https://github.com/a-sh))
- Fixed Zentlink showing and saving an unavailable model after selecting it on a running ACP agent
- Fixed importing a session switching it from its own model to the provider's default model
- Fixed a message from another agent cancelling the recipient's pending question or approval before you could answer it (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed an agent never being notified of completion after sending a prompt to a closed or archived agent on a connected host
- Fixed creating a child agent failing with "Caller agent not found" after a daemon restart until the parent chat had been opened
- Fixed an agent still showing as failed after it resumed from a provider error and completed its next turn (by [@luoph](https://github.com/luoph))
- Fixed a detached subagent still showing under its archived parent until refresh (by [@luoph](https://github.com/luoph))
- Fixed opening an agent failing with "Working directory does not exist" instead of showing its saved conversation
- Fixed the daemon re-reading all archived agent and workspace history on every workspace update
- Fixed the daemon repeatedly running Git commands in a workspace folder that was deleted while its file watcher was in fallback polling (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed workspace service connections staying open after the browser tab closes or reloads (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed the daemon web UI answering missing `/.well-known/*` requests with the app page instead of a 404 (by [@HomicideZero](https://github.com/HomicideZero))
- Fixed schedules accepting cron steps after a single number, such as `0/15 * * * *`, and running them hourly; they are now rejected (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed cron schedules that set both day-of-month and day-of-week running only when both matched instead of when either matches (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed `zentlink logs --json` printing the plain-text transcript instead of JSON (by [@hadan8977](https://github.com/hadan8977))
- Fixed the `create_agent` tool not telling agents that creating an agent on another provider needs a mode (by [@guerinnoah](https://github.com/guerinnoah))
- Fixed terminals failing to open on Windows machines where Windows PowerShell cannot run `Get-CimInstance`
- Fixed the terminal typing its version reply into the shell when a program queries the terminal version (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed a finger drag in the web terminal scrolling history about twice as far as the drag (by [@sinomoe](https://github.com/sinomoe))
- Fixed mouse scrolling in terminal programs such as Copilot CLI stopping after switching away from the terminal and back (by [@imink](https://github.com/imink))
- Fixed dropping several files onto a remote terminal pasting their paths with no space between them (by [@sebastianarena](https://github.com/sebastianarena))
- Fixed the `browser_fill` tool reporting success without updating React-controlled inputs and textareas
- Fixed `browser_evaluate` failing on pages whose Content Security Policy omits `unsafe-eval` (by [@amustapha](https://github.com/amustapha))
- Fixed `browser_logs` omitting the HTTP status of each network request (by [@amustapha](https://github.com/amustapha))

### Plugins

- Added plugin subscriptions, which stream live events from the daemon to a plugin's panels, and binary (`Uint8Array`) payloads for plugin RPCs and events
- Added an agent's background task count (`backgroundWork.count`) and `background` flag to plugin agent snapshots, and a `background` flag to agent hooks
- Changed Settings → Plugins to open a plugin's settings from a cog button, with a tab per settings screen
- Added an upward chevron to plugin composer pills that open a menu or popover
- Changed daemon startup to launch configured plugins concurrently instead of one after another (by [@DAnaeto](https://github.com/DAnaeto))
- Fixed registry plugin installs failing with "npm artifact changed since review" when the host's npm uses a registry mirror (by [@tlipoca9](https://github.com/tlipoca9))
- Fixed a plugin the daemon terminated for an invalid message staying listed with no exit reported (by [@Brandon168](https://github.com/Brandon168))
- Fixed ACP provider plugins dropping the token usage an agent reports in its prompt response (by [@Myasuka](https://github.com/Myasuka))
- Fixed the published `@getzentlink/*` npm packages declaring no license; they now declare Apache-2.0 (by [@mdlawson](https://github.com/mdlawson), [@ragokan](https://github.com/ragokan))
- Fixed forking from an earlier reply failing with "This checkpoint changed after it was created" after a plugin updated one of its timeline cards (by [@monarchmaisuriya](https://github.com/monarchmaisuriya))
- Fixed Collapse turns leaving a turn open, or folding to an earlier reply, when a plugin renders the final reply (by [@geoqiao](https://github.com/geoqiao))
- Fixed plugin screens showing "This plugin surface is unavailable" while the plugin catalog is still loading after an app reload (by [@vs-tahir](https://github.com/vs-tahir))
- Fixed the Workspaces list being pushed out of the mobile sidebar on short screens when plugins add many navigation items (by [@jaredwang](https://github.com/jaredwang))
- Fixed timeline plugins not receiving the sender, event and original text on agent-message tool calls (by [@RRD-dev](https://github.com/RRD-dev), [@luoph](https://github.com/luoph))
- Fixed plugin RPCs failing when their input or output schema uses a transform

### Notes

- Background tasks, the Change base picker, archive undo, background agents, plugin subscriptions and fx need both the host and the app on this version

## 0.15.4 - 2026-11-10

### Added

- Added Claude Fable 5.2 and Mythos 5.2 with medium default effort (by [@gengjiawen](https://github.com/gengjiawen), [@gudcks](https://github.com/gudcks))

### Notes

- Both models require Claude Code 2.1.321 or newer; Mythos 5.2 appears only when Claude Code advertises access

## 0.15.3 - 2026-11-06

### Fixed

- Fixed conversation text becoming blurred when opening or dismissing the keyboard on iOS 26+ (by [@dgreensp](https://github.com/dgreensp))

## 0.15.2 - 2026-11-05

### Added

- Added a first-run setup on Zentlink Desktop and web that walks new users through theme, providers, projects, agent orchestration and the mobile app, with Settings → General → Show setup again to reopen it
- Added project suggestions from the folders where you ran Claude Code, Codex, OpenCode or Pi, shown in the setup Projects step

### Improved

- Changed the theme picker to a grid of tiles with a preview of each theme
- Replaced the "Loading…" text in Providers settings with skeleton rows
- Changed controls to two sizes: default controls are 32px tall on desktop and 44px on phones, and compact controls are 28px
- Changed first launch to go from the loading screen straight into setup instead of showing the empty home first
- Changed dialogs on desktop and web to fade in over about 160ms
- Changed modal and sheet backgrounds to match the screen background
- Changed documentation links in Settings sections to a `Label ↗` link beside the section title

## 0.15.1 - 2026-11-05

### Fixed

- Fixed the daemon failing to start when the terminal worker cannot read its own process identity, which left Zentlink Desktop without a daemon on Windows machines where Windows PowerShell 5.1 cannot run `Get-CimInstance`

## 0.15.0 - 2026-11-03

Daemon restarts now keep terminal programs running. Interrupted agents can resume in their existing conversations when you turn on agent recovery.

Mobile terminals have native rendering and draggable text-selection handles. Reconnecting restores up to 10,000 lines of terminal history.

Worktree setup can copy ignored files and use plugin-defined locations before agents start.

### Added

- Insert known agent commands from replies into the Composer draft
- Reuse running OpenCode v2 services (by [@mcowger](https://github.com/mcowger))
- Kept terminal programs running across daemon restarts, crashes and supported updates (by [@sebastianarena](https://github.com/sebastianarena))
- Added an opt-in setting to resume interrupted agents in their existing conversations after a host restart (by [@coolwindX](https://github.com/coolwindX), [@suntianc](https://github.com/suntianc))
- Added draggable terminal text-selection handles on iOS and Android
- Let phones and tablets rotate with the system orientation setting (by [@magiclaw](https://github.com/magiclaw), [@yzim](https://github.com/yzim))
- Copy ignored files selected by `.worktreeinclude` into new worktrees before setup and agents start (by [@cprecioso](https://github.com/cprecioso))
- Added daemon-wide support for `HTTP_PROXY`, `HTTPS_PROXY` and `NO_PROXY`
- Fetch usage only while displayed, with a host setting to disable usage checks entirely

### Improved

- Replaced mobile terminal text rendering to align CJK characters, emoji, styled text and the cursor with terminal columns
- Restore the configured terminal scrollback on reconnect, up to 10,000 retained lines (by [@DrakenKor](https://github.com/DrakenKor), [@lennartschoch](https://github.com/lennartschoch))
- Load paginated Codex histories when importing or reopening sessions (by [@dundunHa](https://github.com/dundunHa), [@hr95savage](https://github.com/hr95savage))
- Stopped rereading and retaining an unused copy of Codex history when reopening a cached chat
- Split large daemon responses across relay frames instead of disconnecting at the frame limit
- Truncate oversized chat entries before sending them to the app, including large tool results and embedded data
- Show subagent activity in its own panel instead of duplicating it inside the parent’s tool card
- Show exact usage reset times alongside more precise countdowns

### Plugins

- Fixed discarded messages returning after rewinding plugin conversations (by [@mcowger](https://github.com/mcowger), [@omercnet](https://github.com/omercnet))
- Reduced plugin downloads with smaller client bundles and a cache reused across reconnects and app launches (by [@luoph](https://github.com/luoph), [@RRD-dev](https://github.com/RRD-dev))
- Preserved plugin screens and local state during temporary host disconnections (by [@luoph](https://github.com/luoph), [@RRD-dev](https://github.com/RRD-dev))
- Let plugins choose worktree locations and creation options through `worktree.create.before` (by [@mcowger](https://github.com/mcowger))
- Added `server.addHook` with an awaited `worktree.create.after` hook before workspace setup and agents start
- Released redundant plugin streaming snapshots instead of retaining them for the session’s lifetime (by [@suntianc](https://github.com/suntianc))

### Fixed

- Fixed rewinding Claude conversations to messages sent during an active turn (by [@tieo](https://github.com/tieo))
- Fixed duplicate rows and missing replies when resuming Claude subagents after reopening a session (by [@luoph](https://github.com/luoph), [@RRD-dev](https://github.com/RRD-dev))
- Fixed Codex agents created without a prompt failing after their runtime reopens (by [@babo-jeonguk](https://github.com/babo-jeonguk))
- Fixed newly running agents appearing as finished immediately after creation (by [@luoph](https://github.com/luoph))
- Fixed ACP startup exits waiting for a timeout instead of reporting the process error (by [@Peanut-HZM](https://github.com/Peanut-HZM))
- Fixed skills missing from new ACP agents when commands arrive in multiple batches (by [@Peanut-HZM](https://github.com/Peanut-HZM))
- Fixed sidebar titles and statuses stopping updates after directory subscriptions are released (by [@ragokan](https://github.com/ragokan))
- Kept the open workspace visible in collapsed sidebar groups (by [@0xroylee](https://github.com/0xroylee))
- Fixed relative chat links opening missing files instead of files in nested repositories (by [@apple-ouyang](https://github.com/apple-ouyang))
- Accepted host:port and pasted URLs in the Direct connection Host field (by [@DaydreamCoding](https://github.com/DaydreamCoding))
- Fixed terminal Ctrl+V paste over plain HTTP on non-Mac keyboards (by [@DaydreamCoding](https://github.com/DaydreamCoding))
- Stopped failed history loads from repeatedly reopening the provider, with Retry available in the chat
- Fixed Claude settings files being discarded when Zentlink adds its own launch settings (by [@yayugu](https://github.com/yayugu))
- Fixed steering messages replacing a turn that was still starting and losing its original prompt
- Fixed Pi tool-result images missing during streaming and after reopening the chat (by [@duyiliu](https://github.com/duyiliu))
- Fixed completed `edxeth/pi-subagents` children remaining marked as working (by [@Zeno2019](https://github.com/Zeno2019))
- Fixed Claude background subagent status after reopening a conversation
- Fixed reused plugin subagents showing their previous completed status during new work (by [@bccy](https://github.com/bccy))
- Fixed custom Codex providers with reserved names such as `ollama` (by [@mr860819](https://github.com/mr860819))
- Fixed the MiniMax Code catalog command failing to select an executable (by [@Peanut-HZM](https://github.com/Peanut-HZM))
- Fixed Android keeping the wrong layout after folding or unfolding while backgrounded
- Fixed Android workspace layouts and header fades retaining their old size after rotation
- Fixed chat reconnecting and updating status being hidden behind the header on iOS and Android phones
- Fixed deleted agents leaving unclosable tabs in another window (by [@loganmeyer](https://github.com/loganmeyer))
- Fixed transcript text retaining old theme colors after the theme changes while the window is hidden (by [@Nurshot](https://github.com/Nurshot), [@dansabin](https://github.com/dansabin))
- Fixed web menus snapping back to their loading size after content arrives (by [@babo-jeonguk](https://github.com/babo-jeonguk))
- Fixed split dividers drifting ahead of or behind the pointer while dragging
- Fixed delayed native filesystem watcher startup leaving Git updates unobserved
- Fixed bundled skill arguments being passed incorrectly to Codex and Pi (by [@AspireOne](https://github.com/AspireOne))

### Notes

- The first upgrade from 0.14.0 still closes terminals; terminal preservation starts once the new daemon is installed, and Windows desktop app upgrades still close them
- Agent recovery is off by default; turn on **Resume agents after restart** in Host settings → Agents to send `Resume working.` or your own prompt
- Before downgrading to 0.14.0, restore a backed-up `config.json` or remove the saved agent-resume and usage-check settings

## 0.14.0 - 2026-10-29

Plugins can now add tools to individual agents and configure their MCP servers when sessions open.

Completed conversation turns can be collapsed into summaries and expanded to read the full exchange.

Voice settings now let you configure speech providers and download local models with one tap, including SenseVoice and Whisper for Chinese dictation. Voice mode is now opt-in.

### Added

- Let plugins give tools to specific agents
- Added Chat display settings that group tool calls or collapse completed conversation turns (by [@akaready](https://github.com/akaready), [@Dey11](https://github.com/Dey11), [@Sebeb](https://github.com/Sebeb), [@Waishnav](https://github.com/Waishnav))
- Let plugins add MCP servers whenever an agent session opens
- Added downloadable local speech models in Voice settings, including SenseVoice and Whisper for Chinese dictation
- Added a choice of Enter or ⌘/Ctrl+Enter to send messages (by [@lukelabonte](https://github.com/lukelabonte))
- Added sent-message recall with Up and Down in an empty web or desktop Composer
- Added long-press Send to queue a message or send it immediately (by [@bjspi](https://github.com/bjspi))
- Added project-specific editor choices, including Xcode on macOS (by [@kinoroy](https://github.com/kinoroy))

### Improved

- Release eligible agent runtimes after one idle hour, resuming the saved session on the next prompt
- Added a link back to the parent in subagent panes
- Opened subagents in place of the subagent list on phones, with Back returning to the list
- Added clickable links and selectable descriptions to question cards (by [@NoSync](https://github.com/NoSync))
- Kept large Import session lists responsive on web (by [@royenheart](https://github.com/royenheart))
- Enlarged project and workspace menu buttons on phones
- Stopped hidden chats from rendering incoming text updates
- Reduced stalls when highlighting and wrapping large diffs
- Reduced daemon stalls when opening and paging large Claude and OMP histories (by [@ragokan](https://github.com/ragokan))
- Reduced daemon stalls during plugin builds, image processing and config reloads
- Reduced blocking filesystem work during workspace and project refreshes

### Fixed

- Fixed terminal glyph corruption when shared WebGL texture atlases change (by [@donghyeonan](https://github.com/donghyeonan))
- Fixed restored workspaces with no open chat staying on Loading workspace at launch on phones
- Fixed restored agent tabs appearing in unrelated workspaces (by [@odoo-mvds](https://github.com/odoo-mvds))
- Fixed background Git fetches opening credential prompts
- Fixed failed SSH tunnels crashing callers with an unhandled EPIPE
- Fixed brief Windows file locks preventing atomic saves
- Fixed large ACP terminal output blocking daemon requests (by [@bbtfr](https://github.com/bbtfr))
- Fixed messages sent during Pi manual compaction failing instead of waiting (by [@itssimon](https://github.com/itssimon))
- Fixed late tool updates creating duplicate rows during overlapping turns (by [@luoph](https://github.com/luoph))
- Fixed plugin ACP reasoning appearing inside assistant replies when message IDs match (by [@cncolder](https://github.com/cncolder))
- Fixed outside-folder links replacing Files with an access error (by [@jtomaszewski](https://github.com/jtomaszewski))
- Fixed command suggestions overlapping a growing Composer on phones
- Fixed bare Markdown URLs losing ports or stopping at colons in paths (by [@mariotaku](https://github.com/mariotaku))
- Fixed inline code sizing inside emphasis, links and headings
- Fixed compact navigation sizes and a cramped Settings detail pane in docked windows 600–719 wide (by [@zeyugao](https://github.com/zeyugao))
- Fixed Settings losing the selected host or sidebar scroll position between sections (by [@bingqilinweimaotai](https://github.com/bingqilinweimaotai), [@wangnan0916](https://github.com/wangnan0916))
- Fixed OpenCode v2 subagent rows missing model and token details (by [@Davnn1](https://github.com/Davnn1))
- Fixed file-link tooltips staying over the preview after leaving a chat
- Fixed model discovery errors touching the model picker edges (by [@ilteoood](https://github.com/ilteoood))
- Fixed model selectors staying open over Settings (by [@ragokan](https://github.com/ragokan))

### Notes

- Voice mode now defaults to off; enable it in Voice settings
- If environment variables select OpenAI speech, move keys and endpoints stored only in legacy `providers.openai` into Voice settings
- Before downgrading to 0.13.2, restore a backed-up `config.json` or convert speech credentials and idle-cleanup settings saved by 0.14.0
- Install the optional [Claude Code entrypoint plugin](https://zentic.sh/plugins/debin-ge/claude-code-entrypoint-env) to launch Claude sessions with `CLAUDE_CODE_ENTRYPOINT=Zentlink`, a community workaround for subscription limits draining faster (by [@david828019-oss](https://github.com/david828019-oss))

## 0.13.2 - 2026-10-26

### Fixed

- Fixed repeated Android animation exceptions for views that have already unmounted
- Fixed the Android animation run loop continuing while the app is in the background
- Fixed finished Android chat messages being remeasured during streaming updates
- Fixed bottom sheets retaining window-size listeners after closing

## 0.13.1 - 2026-10-26

### Fixed

- Fixed a startup crash with Show background enabled and eight or more workspaces in a project (by [@budivoogt](https://github.com/budivoogt))

## 0.13.0 - 2026-10-24

Foldable phone layouts, agents that delegate work to other machines, plugin file panels, and plugin translations.

Connect your daemon to another machine, then ask an agent to delegate work there:

```sh
zentlink host add 192.168.1.20:6767 --label studio
zentlink host add 'ssh://me@build-box' --label build-box
zentlink host add 'relay://...' --label laptop
```

### Added

- Added support for foldable phones such as iPhone Duo, which switch to the wide layout when unfolded
- Added connected hosts, so agents can create, prompt and monitor agents on other machines and see them in the Subagents track
- Added zentic.sh in Simplified Chinese at [zentic.sh/zh-CN](https://zentic.sh/zh-CN)
- Added All changes to the Changes pane as the default, showing committed and uncommitted work since the branch base in one diff
- Added Implement with Auto mode to Claude plan approvals when Auto was on before Plan
- Added pasting images and dropping files into terminals, so agent TUIs such as Claude Code and Codex can read them, including on remote hosts (by [@gerardbalaoro](https://github.com/gerardbalaoro))

### Improved

- Changed sidebar workspaces to sort by Created, with Last prompt and Manual under Display → Sort
- Changed long project groups in the sidebar to show seven workspaces plus any that need attention or are working, with Show more for the rest
- Changed Command Center agent and workspace results to show the same icons and status as tabs and the sidebar
- Changed Manual metadata generation to use only the models you chose, without falling back to the defaults
- Changed the Host field on New workspace to always show, with Add host at the end of its menu
- Changed Explorer to use the same tabs and launcher on phones, tablets and desktop
- Changed Explorer tabs on phones to keep full labels and scroll, with Close moved to the long-press menu
- Changed relay connections to require the daemon password when the daemon has one; re-add relay hosts saved without it (by [@nickmaglowsch](https://github.com/nickmaglowsch))
- Kept the sidebar open on phones when you cancel Search, Import session or Add project
- Updated pinned ACP agents to their latest releases (by [@JunWeiUp](https://github.com/JunWeiUp), [@LouisDeconinck](https://github.com/LouisDeconinck))
- Removed the legacy terminal renderer; iOS and Android always use the native terminal renderer
- Changed usage rows to say whether a percentage is used or remaining, in the app's language (by [@michaelmwu](https://github.com/michaelmwu))
- Changed an agent's report and its finish notification to reach the parent agent as one message
- Stopped sending workspace setup output to apps that are not showing that workspace's Setup panel
- Paused status ring animations inside hidden panels on iOS and Android (by [@peterkeen](https://github.com/peterkeen))
- Reduced app startup work by loading only the selected language's translations (by [@colonelpanic8](https://github.com/colonelpanic8))
- Removed repeated workspace layout saves when nothing changed (by [@colonelpanic8](https://github.com/colonelpanic8))

### Plugins

- Added [file panels](https://zentic.sh/docs/plugins/reference#file-panels), so a plugin can open matching files in the file tab, such as a PDF viewer or a rich Markdown editor
- Added `useTabState` for per-tab panel state that survives reloads, and `addAgentPanel`; workspace, agent and file panels share the `workspaceId`, `params`, `revision` and `tab` props
- Added [plugin translations](https://zentic.sh/docs/plugins/reference#runtime-translations), so plugin content and labels follow the app's language
- Added translated plugin listings through `translations` in `zentlink-plugin.json` and `OVERVIEW.zh-CN.md`
- Added `Markdown` to `@getzentlink/plugin/client/ui` to render Markdown with Zentlink's renderer
- Added inline SVG and component icons to every plugin `icon`
- Changed every plugin UI import to `@getzentlink/plugin/client/ui`; the previous entry point, including `useRevealedText`, still works and is deprecated (by [@luoph](https://github.com/luoph), [@RRD-dev](https://github.com/RRD-dev), [@mcowger](https://github.com/mcowger))
- Deprecated the panel `context` and `agentId` props and `addWorkspacePanel`'s `context` field; use `params.agentId` and `addAgentPanel`
- Changed turn-ended hooks to send an empty `timeline`; fetch recent history with `timeline.refetch` instead
- Fixed plugin header buttons missing on phones and narrow windows; they now appear in the workspace ··· menu
- Fixed reopened ACP plugin agents showing an empty chat (by [@nistream](https://github.com/nistream))
- Fixed notification timeline transformers failing to load with "invalid item type: notification" (by [@Gavinchen92](https://github.com/Gavinchen92))

### Fixed

- Fixed agents showing as running after a daemon restart
- Fixed parent agents never hearing from `notifyOnFinish` children after a daemon restart
- Fixed opening a large Claude session showing an empty chat or crashing the daemon (by [@ZouYusheng](https://github.com/ZouYusheng))
- Fixed Import session crashing the daemon with large Claude histories (by [@lanej](https://github.com/lanej))
- Fixed hosts staying in Error when the direct connection drops instead of switching to a saved relay connection (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed tapping a notification opening a stale workspace on iOS, and Android reopening the notification's agent on every app reopen (by [@kassamkhoja](https://github.com/kassamkhoja))
- Fixed sidebar PR status and checks disappearing after the app reconnects
- Fixed workspace diff stats and merged-PR auto-archive missing updates while no app was showing the workspace
- Fixed the `/` and `@` picker on iPhone covering the composer and hiding its best match behind the keyboard (by [@masz77](https://github.com/masz77))
- Fixed reopening a workspace marked unread on a phone leaving its agent stuck loading
- Fixed a new workspace's pin or title disappearing from the sidebar until the next update (by [@stv1024](https://github.com/stv1024))
- Fixed Claude background command notifications appearing twice after a daemon restart
- Fixed voice replies skipping later sentences with OpenAI-compatible speech servers (by [@grueneisfabian](https://github.com/grueneisfabian))
- Fixed Cursor usage showing bonus spend as overage instead of the quota percentages (by [@kbitz](https://github.com/kbitz), [@stackia](https://github.com/stackia))
- Fixed the Android tablet taskbar covering the sidebar's Add project, Hosts, Help and Settings
- Fixed Command Center jumping back to the selected result while you scroll
- Fixed Claude system context appearing as an assistant message in imported or restored chats (by [@khevamann](https://github.com/khevamann), [@rogerluan](https://github.com/rogerluan))
- Fixed saved workspace tabs being lost when leaving or reloading the app right after it loads
- Fixed relative links in Markdown preview resolving from the workspace root instead of the document's folder
- Fixed Add image failing with "Failed to select image" on Android after changing the font size (by [@RRD-dev](https://github.com/RRD-dev), [@idoyana](https://github.com/idoyana), [@luoph](https://github.com/luoph))
- Fixed popovers, tooltips and context menus on Android opening one status bar below their trigger
- Fixed the active Explorer tab being invisible in the light theme
- Fixed Android showing "Host not found" for untrusted certificates, and TLS advice for hostnames that don't resolve
- Fixed the keyboard covering focused Settings fields on Android
- Fixed Pull or Push appearing twice in the compact Changes menu (by [@az33zy](https://github.com/az33zy))
- Fixed Jump to tab and Jump to workspace saving shortcuts that don't end in a number
- Fixed `zentlink agent archive` reporting `AGENT_NOT_FOUND` for agents beyond the first 200 (by [@L4XB](https://github.com/L4XB), [@hteo1337](https://github.com/hteo1337))
- Fixed archived agents reappearing in MCP `list_agents` after their history was read (by [@thomasvan](https://github.com/thomasvan))
- Fixed detached agents created with `notifyOnFinish` never notifying their creator (by [@thomasvan](https://github.com/thomasvan))
- Fixed OpenCode agents being told `notifyOnFinish` defaults to off (by [@gszep](https://github.com/gszep))
- Fixed Pi subagent rows staying running when a resume is refused
- Fixed Android source builds downloading a second NDK (by [@dwyanewang](https://github.com/dwyanewang))
- Fixed Nix packages reporting the AGPL license instead of Apache-2.0

## 0.12.0 - 2026-10-19

Background workspaces, a new Markdown renderer with selection across paragraphs on phones, a reworked phone layout, and more than 120 fixes.

**Before upgrading:** `zentlink run --background` is deprecated in favor of `--no-wait`, and `zentlink permit allow` and `deny` now exit non-zero when the daemon doesn't confirm within 15 seconds

### Added

- Added background workspaces, hidden from the sidebar unless Show background is on (by [@gpambrozio](https://github.com/gpambrozio), [@marvin-ambrozio](https://github.com/marvin-ambrozio))
- Added a Send feedback button to the diff pane, so review comments reach an agent without opening its chat
- Added a fullscreen composer on phones
- Added the sender's name to messages one agent sends another
- Added Claude Mythos 5.1 when the installed Claude Code advertises it
- Added option previews to Claude question cards (by [@gabrielgiordan](https://github.com/gabrielgiordan))
- Added `zentlink usage` to show account quotas, balances, and reset times from the CLI

### Improved

- Changed text selection in replies on iOS and Android to cross paragraphs, headings, and lists
- Added a copy button to code blocks on iOS and Android
- Changed wide Markdown tables on iOS and Android to scroll sideways
- Changed phone layouts to a floating header
- Moved New agent and New terminal on phones into the tab switcher
- Moved workspace scripts on phones into ⋯ → Scripts, which shows what is running
- Changed phones to open files and subagents in a closable sheet, with Open as tab for subagents
- Changed diff comments on phones to open in a sheet instead of an editor inside the code
- Changed Settings on phones to large tiles grouped into App and Host
- Changed Command Center to rank workspaces and agents by match and then recency, and to show timestamps, project icons, and highlighted matches
- Added each Zentlink subagent's model, thinking, mode, and context under its title in the subagents list
- Made subagent rows in the Subagents panel taller on phones, and gave their archive and detach buttons the standard press highlight
- Changed Zentlink tool calls in chats to lead with the action and its context, such as Send message · the first line of the prompt
- Changed the New workspace form on phones to full-width fields, with Import session in the header
- Reduced rendering work in long chats while a reply streams (by [@colonelpanic8](https://github.com/colonelpanic8))
- Made reopening the sidebar about 45% faster
- Made projects and workspaces load faster after the app reconnects
- Changed messages one agent sends another through the CLI or MCP to steer its running turn instead of interrupting it (by [@derwells](https://github.com/derwells))
- Changed Gitea and Forgejo fork PR checkouts to include the fork owner in the branch name, such as `bob/patch-1` (by [@alexanderadam](https://github.com/alexanderadam))

### Plugins

- Fixed plugins that import Zentlink protocol types failing to install with "Could not resolve type dependency"
- Fixed `providers.waitForReady` throwing in plugins on the mobile app (by [@GeorgeR](https://github.com/GeorgeR))
- Fixed the chat outline not jumping to prompts rendered by a timeline plugin (by [@lukeRRD](https://github.com/lukeRRD))
- Fixed Escape stopping the running agent instead of first closing an open plugin preview (by [@RRD-dev](https://github.com/RRD-dev), [@luoph](https://github.com/luoph))
- Fixed `zentlink plugin reload` failing with a 60-second timeout while the reload was still running (by [@Mtuchel](https://github.com/Mtuchel))
- Fixed follow-ups sent while a plugin ACP agent runs failing with "Provider does not support prompt.steer" (by [@simonepri](https://github.com/simonepri))
- Fixed Find showing no matches for prompt text drawn by a timeline plugin (by [@a-grasso](https://github.com/a-grasso))
- Fixed late-loading composer plugin pills covering Copy and Fork after reopening a chat (by [@sholiday](https://github.com/sholiday))

### Fixed

- Fixed iOS replies with list items that render blank, and text that keeps a stale width after a resize or rotation
- Fixed plugin hosts, the CLI, and the desktop app growing to about 1 GB of memory after running for 30 to 75 minutes (by [@babo-jeonguk](https://github.com/babo-jeonguk))
- Fixed the daemon running out of memory during long OpenCode v2 reply or reasoning streams
- Fixed archived ACP agents starting a provider process that kept running each time their timeline loaded (by [@apple-ouyang](https://github.com/apple-ouyang))
- Fixed oversized attachments disconnecting the host in a loop instead of failing with a size error
- Fixed Download in Files failing on hosts connected over relay, SSH, or a socket (by [@odoo-mvds](https://github.com/odoo-mvds), [@YASICJUNWOO](https://github.com/YASICJUNWOO), [@JrDw0](https://github.com/JrDw0))
- Fixed Changes showing no diff lines with custom Git diff settings, such as `color.diff=always` or an external diff command (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed an incomplete font name in Appearance breaking the app's styling
- Fixed the Linux desktop window never appearing when the hidden window renders no frames (by [@EhEo](https://github.com/EhEo))
- Fixed opening another agent or workspace stalling while a different agent on the same host is streaming (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed the project's New workspace button choosing the first host instead of the active workspace's host
- Fixed the composer staying focused after switching tabs with keyboard shortcuts in touch browsers
- Fixed the daemon running out of memory when several directory searches overlap on a large folder tree
- Fixed dragging the Explorer edge stuttering with several panes open (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed agent creation showing an error and a retry draft when the provider rejected the first prompt
- Fixed new agent drafts staying on "Loading…" when the host is disconnected; they now say "Host is not connected" and keep your draft (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed reloading a chat during a streaming reply showing a frozen copy above the live one and dropping the ending
- Fixed question cards spinning forever when an answer fails to send; they now show the error and keep your answers (by [@xzthemeofsss](https://github.com/xzthemeofsss))
- Fixed parent agents missing the finish notification when a child finished its first turn very quickly (by [@ahmet-izgi](https://github.com/ahmet-izgi))
- Fixed parent agents being told a child finished when its task was stopped or reloaded (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed Codex chats containing U+2028 or U+2029 failing to reopen on Node 24 (by [@grahameger](https://github.com/grahameger), [@jtsang4](https://github.com/jtsang4), [@kotusenka](https://github.com/kotusenka))
- Fixed resumed Codex goals appearing idle and refusing Stop after a continuation (by [@hemaaanth](https://github.com/hemaaanth))
- Fixed Add Project directory search hanging the daemon on macOS when it entered `~/Library` (by [@lardissone](https://github.com/lardissone))
- Fixed New workspace failing with "Invalid mode" when the saved mode isn't offered by the provider (by [@mcowger](https://github.com/mcowger))
- Fixed answering multi-select OpenCode v2 questions failing with "Invalid answer" (by [@gammons](https://github.com/gammons))
- Fixed browser screenshots failing the turn on OpenCode v2 agents
- Fixed OpenCode v2 agents receiving "HTTP 500" instead of the Zentlink tool error
- Fixed OpenCode agents receiving "HTTP 500" instead of a readable error when they call a Zentlink tool with invalid arguments or an unknown name
- Fixed rewinding a Claude conversation failing with "Session not found" when the provider sets `CLAUDE_CONFIG_DIR`
- Fixed changing a running Claude agent's thinking level and then its mode killing its running command
- Fixed Claude models that need a recent Claude Code being hidden when the provider command is a wrapper script (by [@SulthanZahran1](https://github.com/SulthanZahran1))
- Fixed background Claude subagent cards staying empty while the subagent works, including after the parent finishes
- Fixed Copilot staying in Plan mode and refusing edits after you select Allow All
- Fixed imported Claude Code sessions taking their first prompt as the name instead of their `/rename` title (by [@platanus-kr](https://github.com/platanus-kr))
- Fixed a wrongly shaped answer to a Claude question reporting success and discarding the question (by [@thomasvan](https://github.com/thomasvan))
- Fixed Cursor agents showing no plan usage in their context details (by [@gengjiawen](https://github.com/gengjiawen))
- Fixed the Claude context meter counting only output tokens when a proxy reports input usage at the end of the response (by [@kywoo26](https://github.com/kywoo26))
- Fixed the Claude context meter showing a 1M maximum after switching back to a 200k model
- Fixed the context meter staying empty during the first turn on custom Claude `[1m]` models
- Fixed a schedule never running again after one of its runs could not be recorded
- Fixed schedules sharing a cron minute running a slot twice and skipping the next occurrence (by [@keithpk](https://github.com/keithpk))
- Fixed Committed showing no changes for worktrees created from an existing branch (by [@cr-2takumax](https://github.com/cr-2takumax))
- Fixed Discard and commit diffs in Changes for workspaces opened at a repository subdirectory (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed renamed and edited files showing every line as added in Changes
- Fixed renamed files opened from a commit showing as new files
- Fixed Changes showing no diff for filenames containing quotes, backslashes, or tabs (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed Changes dropping removed lines that start with `--`, such as SQL comments (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed the Diff tab staying on a spinner after the first edit in a clean workspace
- Fixed worktree creation failing after running `git init` in a project added before Git
- Fixed new worktrees not opening the terminals configured in `zentlink.json` after setup (by [@davidyang](https://github.com/davidyang))
- Fixed a service newly added to `zentlink.json` failing to start until the daemon restarted
- Fixed workspace service URLs returning 502 when the service listens only on IPv6 localhost (by [@marcelocastrobarbosa](https://github.com/marcelocastrobarbosa))
- Fixed terminals that could not be closed when their command was missing or exited immediately (by [@KiraPC](https://github.com/KiraPC))
- Fixed MCP terminal key commands typing arrow and modifier key names instead of sending the keys (by [@Aling33](https://github.com/Aling33))
- Fixed CJK text gaining spaces between characters after returning to a workspace in the native terminal (by [@jasonhnd](https://github.com/jasonhnd), [@liujin0506](https://github.com/liujin0506), [@seob717](https://github.com/seob717))
- Fixed copying Korean text from the terminal on iOS and Android adding spaces between characters or dropping the first one (by [@helloimdevman](https://github.com/helloimdevman))
- Fixed long-pressing a Korean word in the terminal on iOS and Android selecting only one character instead of the whole word
- Fixed the self-hosted web app failing to connect through a reverse proxy on port 80 or 443 (by [@kiawin](https://github.com/kiawin))
- Fixed the Hub connection never reconnecting after a silent network failure
- Fixed remote connections failing on slow networks when another resolved address is unreachable
- Fixed assistant file links with spaces or non-ASCII characters failing with ENOENT (by [@apple-ouyang](https://github.com/apple-ouyang), [@sunshinehomeyu-blip](https://github.com/sunshinehomeyu-blip))
- Fixed local images in agent replies failing to load when their path contains spaces or non-ASCII characters
- Fixed Markdown file previews not showing images referenced by relative paths (by [@apple-ouyang](https://github.com/apple-ouyang))
- Fixed folder links in chats and Markdown previews opening an error tab or doing nothing; they now open Files with the folder's contents visible
- Fixed Markdown links to files such as `[Capture](capture.png)` doing nothing for some file types
- Fixed iOS sidebar rows staying highlighted and swallowing the next tap after a brief hold (by [@kassamkhoja](https://github.com/kassamkhoja))
- Fixed Android chats scrolling when you long-press to select text (by [@RRD-dev](https://github.com/RRD-dev), [@luoph](https://github.com/luoph))
- Fixed sidebar rows, footer buttons, and Settings items showing no feedback when tapped on touch devices
- Fixed home screen actions being cut off on short phone screens
- Fixed Android dictation stopping with "Dictation was interrupted by another audio source" when another app plays audio
- Fixed Page Up and Page Down not scrolling the chat after clicking a message or closing Find (by [@panta82](https://github.com/panta82))
- Fixed Add Project keyboard selection moving to directories scrolled out of view (by [@superheher](https://github.com/superheher))
- Fixed Enter replacing an email address in the composer with a file mention (by [@jasonhnd](https://github.com/jasonhnd))
- Fixed letter shortcuts not running with non-Latin keyboard layouts such as Russian
- Fixed shortcut recording saving the QWERTY key instead of the typed letter on layouts such as Dvorak
- Fixed rebinding Jump to tab or Jump to workspace keeping only the pressed number instead of 1–9; record existing overrides again (by [@dbunk903](https://github.com/dbunk903))
- Fixed Previous and Next workspace shortcuts stopping at workspace 9 (by [@IEatCodeDaily](https://github.com/IEatCodeDaily))
- Fixed unreadable Android status bar icons in the Light theme and after the system theme changes (by [@terayang](https://github.com/terayang))
- Fixed the pairing QR code getting clipped on iOS and Android (by [@fdkevin0](https://github.com/fdkevin0))
- Fixed a `write EPIPE` error dialog on Linux desktop when the launcher stops reading console output
- Fixed `zentlink permit allow` and `deny` reporting success over SSH while the request stayed pending (by [@budivoogt](https://github.com/budivoogt))
- Fixed files and folders whose names start with two dots, like `..notes.txt`, being hidden and rejected (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed Markdown previews dropping table rows after a `<` that isn't HTML, such as `List<Item>` (by [@gengjiawen](https://github.com/gengjiawen))
- Fixed a literal heading tag appearing when an HTML heading contains a linked image
- Fixed Astro diffs with an empty `{}` expression failing to render
- Fixed slash command argument hints missing from autocomplete for ACP providers (by [@bwestlund17](https://github.com/bwestlund17))
- Fixed terminal profiles configured with the `agy` icon showing a generic bot instead of the Antigravity icon (by [@noahg9](https://github.com/noahg9))
- Fixed the Pi thinking level not updating when a Pi extension changes it
- Fixed Pi subagents from `@tintinweb/pi-subagents` staying running after their turn limit (by [@Chen-DaYi](https://github.com/Chen-DaYi))
- Fixed manual `/compact` on OMP agents showing no progress and leaving the context meter stale
- Fixed follow-ups to idle OMP agents staying queued instead of starting the agent (by [@nhthung](https://github.com/nhthung))
- Fixed voice mode TTS rejecting model and voice names from OpenAI-compatible servers (by [@khimaros](https://github.com/khimaros))
- Fixed the xhigh thinking option showing "Extra high" instead of its configured label (by [@EliorFureraj](https://github.com/EliorFureraj))
- Fixed the Remove button going off screen for long custom model names in provider settings
- Fixed the starting-ref picker not finding GitLab merge requests and issues by number
- Fixed the starting-ref picker hiding change requests that match only in their description
- Fixed @-mentions not finding plan files under `.cursor/plans` (by [@chyendongnhanh338](https://github.com/chyendongnhanh338))
- Fixed Zentlink replacing a symlinked `config.json` with a regular file when saving settings
- Fixed the published config schema rejecting valid settings such as `agentProfiles` and `plugins` (by [@ragokan](https://github.com/ragokan))
- Fixed duplicating a folder turning its relative symlinks into absolute links to the original (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed renaming an untracked file like `[id].tsx` failing when a tracked file matches it as a pattern (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed saving workspace files with long names failing with `ENAMETOOLONG` (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed worktree creation and Changes failing for projects whose folder name ends in a space
- Fixed merging a worktree when the base branch's worktree path contains a newline or ends in a space (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed `zentlink agent ls` listing only the first 200 agents (by [@hteo1337](https://github.com/hteo1337))
- Fixed `zentlink worktree ls` and `zentlink worktree archive` failing with "cwd or repoRoot is required" (by [@jasonhnd](https://github.com/jasonhnd))
- Fixed `zentlink worktree ls` listing an archived worktree for up to 15 seconds (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed `zentlink logs --since` printing activity from before the requested timestamp (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed `zentlink logs --follow` splitting words across lines as text streams in (by [@fiorelorenzo](https://github.com/fiorelorenzo))
- Fixed `zentlink logs` printing reasoning after the reply that followed it
- Fixed the daemon keeping files open after a canceled HTTP download (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed Linux desktop windows showing a generic icon instead of the Zentlink icon (by [@whme](https://github.com/whme), [@panta82](https://github.com/panta82))
- Fixed Google Play listing Android devices without a camera as incompatible
- Fixed `nix build .#desktop` running out of memory on Macs with less than 15 GB of RAM (by [@truelecter](https://github.com/truelecter))
- Fixed usage providers changing places after Refresh all (by [@sleroq](https://github.com/sleroq))
- Fixed usage cards losing their last values and showing "Updated" when a refresh fails
- Fixed Usage merging distinct Cursor accounts into one card
- Fixed the OpenCode Go usage icon being nearly invisible on dark themes (by [@az33zy](https://github.com/az33zy))
- Fixed generic icons for Devin, Hermes, Kiro, and Antigravity in provider lists (by [@OMEG-Lu](https://github.com/OMEG-Lu), [@kevenhu001-cyber](https://github.com/kevenhu001-cyber))
- Fixed sidebar setup buttons overflowing the card with long translated labels (by [@gentslava](https://github.com/gentslava))

## 0.11.4 - 2026-10-15

[Hoplite](https://hoplite.sh) joins Zentlink as our first sponsor through the company sponsorship program. Hoplite builds cloud coding agents that turn tasks from GitHub, Linear, Slack and more into pull requests. Thank you to the Hoplite team for supporting Zentlink.

### Fixed

- Fixed Hoplite showing an error in Settings → Providers instead of discovering models in workspaces linked to a Hoplite project

## 0.11.3 - 2026-10-15

### Added

- Added Hoplite as an opt-in provider in the ACP provider catalog (by [@odinglyn0](https://github.com/odinglyn0))
- Added search to the Add provider catalog

### Changed

- Changed Add provider failures to show as a toast

### Fixed

- Fixed Remove being offered for plugin providers such as Antigravity and Muse Code (by [@Ctrl-Creeper](https://github.com/Ctrl-Creeper))

## 0.11.2 - 2026-10-09

### Fixed

- Fixed intermittent text clipping in iOS chats and Markdown previews

## 0.11.1 - 2026-10-07

### Added

- Added Claude Haiku 5.5 for Claude Code 2.1.293 and newer

### Fixed

- Fixed Claude tool calls that run longer than 30 seconds, such as WebFetch or MCP tools, showing up as subagents
- Fixed subagents that finish while the app is disconnected staying "working" until one is opened
- Fixed a Claude agent's history showing "No activity to display" after a daemon restart when its transcript is in another project folder, such as after moving the daemon or running Windows Claude Code from WSL

## 0.11.0 - 2026-10-07

Zentlink 0.11 adds support for the [plugin registry](https://zentic.sh/plugins). Browse community plugins there, install one with `zentlink plugin add owner/slug`, or [submit your own](https://zentic.sh/docs/plugins/publishing#plugin-registry).

**Before upgrading:** `zentlink plugin add owner/repo` now installs from the registry, so use `github:owner/repo` to install straight from GitHub and `./path` for a local directory.

### Added

- Added Muse Code as a provider, with model, approval mode, and reasoning effort controls (by [@millerben95](https://github.com/millerben95))
- Added Antigravity as a provider that drives the installed `agy` CLI, always in Full access
- Added Usage, opened from the sidebar footer as a dialog on desktop and a sheet on mobile, showing each subscription account's quota windows with Refresh
- Added an opt-in Usage summary to the sidebar footer that shows the windows you pin
- Added Usage discovery of ChatGPT logins from Codex CLI, OpenCode, Pi, and OMP
- Added Usage discovery of Claude logins from the Claude Code credential file, the macOS keychain, Pi, and OMP
- Added OpenCode Go to Usage
- Added the reason a Usage card is unavailable, such as an expired login with the command that refreshes it, listing each login's error when none works
- Added mid-turn steering to OMP agents (by [@n24q02m](https://github.com/n24q02m))
- Added Fast mode and an Auto thinking level to OMP (by [@n24q02m](https://github.com/n24q02m), [@abhi-wan-kenobi](https://github.com/abhi-wan-kenobi))
- Added MCP servers to OMP schedules and Hub runs (by [@omercnet](https://github.com/omercnet))
- Added a Content width setting for the maximum width of chat and Markdown files on wide screens
- Added syntax highlighting for Vue files (by [@Davnn1](https://github.com/Davnn1))
- Added `agents.providers.<id>.options` in `config.json` as default options for every provider, with per-agent overrides
- Added the terminal key bar and Paste to terminal panes on iPad and Android tablets (by [@lardissone](https://github.com/lardissone))

### Plugins

- Changed `zentlink plugin add owner/slug` to install the reviewed plugin from the plugin registry, so local directories need a path such as `./slug` and direct GitHub installs need `github:owner/repo`
- Added [screens and sidebar header and footer items](https://zentic.sh/docs/plugins/reference#screens-and-sidebar-items) to the plugin SDK
- Added usage sources to the plugin SDK
- Added `spawnProcess()`, `execCommand()`, and `terminateProcess()` to the plugin SDK for launching CLIs, including Windows `.cmd` and `.bat` scripts
- Added `client.playAudio()` to the plugin SDK for playing audio on every client
- Added an `agent.closed` plugin lifecycle event (by [@ilteoood](https://github.com/ilteoood))
- Added command and environment overrides and availability diagnostics for plugin providers
- Added a display name, icon, screenshots, and videos to the plugin manifest
- Added an `OVERVIEW.md` template to `zentlink plugin init` for plugin registry listings

### Changed

- Changed the context window details to show usage for the account the agent runs under, including custom `CLAUDE_CONFIG_DIR` and `CODEX_HOME` homes
- Changed the context window details on desktop to a hover card with Refresh
- Changed the context window meter to show before an agent's first turn
- Changed Codex Fast to a Speed menu listing the Normal, Fast, and Ultrafast speeds each model offers, shown as a lightning bolt on desktop that turns yellow while Fast or Ultrafast is selected (by [@Nurshot](https://github.com/Nurshot))
- Changed Explorer tabs to work like workspace tabs, with a + menu, drag and drop, and Close for Files and Changes
- Changed Pi and OMP extension context to show as expandable tool rows instead of assistant text, and to hide Pi messages marked hidden
- Moved Import session from the sidebar footer to the New workspace screen
- Changed the sidebar workspace row to show last activity by default on new installs
- Changed compact sidebar footer buttons to 44×44 tap targets
- Changed new workspaces branched from `origin/main` or another remote branch to fetch that branch first (by [@odoo-mvds](https://github.com/odoo-mvds))
- Changed Zentlink's internal Claude agents for branch names, commit messages, and PR text to run with Claude hooks disabled
- Changed OMP approval mode changes to apply on the next idle relaunch, and to be refused during a turn
- Changed relative timestamps in agent, schedule, and Import session rows to keep advancing while on screen

### Fixed

- Fixed Claude agents never showing Thought rows on Claude Opus 4.7 and later (by [@ThePharmer](https://github.com/ThePharmer))
- Fixed a Claude agent showing as running while only its background helpers worked, and a send or Stop killing those helpers (by [@IsakPersson](https://github.com/IsakPersson))
- Fixed a Claude agent in Auto mode failing to switch modes when Claude Code uses Bedrock or Vertex
- Fixed a Claude subagent's auto-mode report showing as a raw SubagentHandback tool card instead of markdown
- Fixed background Claude subagent cards showing as a bare "Task" that stayed running, as "Agent" after a daemon restart, or unlabeled when two launch together
- Fixed Claude Code terminals not showing as needing input when Claude is idle
- Fixed Claude usage calling a rate-limited login again before its retry time
- Fixed a Claude agent that entered plan mode on its own still showing and storing its previous mode
- Fixed a resumed agent returning to its creation-time mode after its mode was changed in the session (by [@ThePlenkov](https://github.com/ThePlenkov))
- Fixed ACP plugin providers failing to launch a `.cmd` or `.bat` CLI on Windows
- Fixed ACP agents running on their default model when the configured model is one the agent does not advertise
- Fixed archiving an ACP agent leaving its provider running when the provider never answers close (by [@apple-ouyang](https://github.com/apple-ouyang))
- Fixed an archived ACP agent showing an empty chat after its worktree was removed
- Fixed ACP agents rejecting every following message after a turn failed with a permission request open
- Fixed the context window meter never appearing for ACP agents that report context usage (by [@apple-ouyang](https://github.com/apple-ouyang))
- Fixed schedule runs and workspace metadata recording `[object Object]` when an ACP agent rejects a session setting
- Fixed OMP agents staying bound to a dead `omp` process after it crashed (by [@viet-initx](https://github.com/viet-initx))
- Fixed OMP multi-select questions showing radio buttons and asking once per choice
- Fixed `/compact` on OMP reporting a failure after 60s while OMP kept compacting (by [@Kh05ifr4nD](https://github.com/Kh05ifr4nD))
- Fixed `zentlink import --provider omp` starting the agent on the default model instead of the session's (by [@alloevil](https://github.com/alloevil))
- Fixed OMP-injected rows showing a `[custom_message]` prefix after a reload (by [@jegork](https://github.com/jegork))
- Fixed OMP tool rows showing raw objects or generic labels for failed tools, Task, Wait, web search, and fetch
- Fixed results of OMP `xd://` writes disappearing from the timeline (by [@kasrakhosravi](https://github.com/kasrakhosravi))
- Fixed the composer showing the stale model after an OMP model fallback (by [@gray-graff](https://github.com/gray-graff))
- Fixed opening an archived OMP agent starting an `omp` process that stayed running (by [@thomasvan](https://github.com/thomasvan))
- Fixed an OMP turn staying running forever when the run contains a message Zentlink does not show, such as an OMP rule reminder
- Fixed a prompt OMP rejects, such as for a missing API key, ending as a completed turn with no error
- Fixed reopened OMP chats showing "Custom message" rows for compactions and other entries OMP writes on its own
- Fixed Pi and OMP sessions whose model was removed failing to import or reopen
- Fixed Pi agents on Pi 0.99 starting without Zentlink's MCP servers when `pi-mcp-adapter` is not installed (by [@ArietidsZ](https://github.com/ArietidsZ))
- Fixed a running Pi subagent showing an empty transcript until it finished
- Fixed a grouped Tintinweb pi-subagents completion marking only its first agent completed and leaving the rest on working
- Fixed OpenCode `ask` rules for `zentlink_*` tools running the tool without a prompt (by [@ymarcus93](https://github.com/ymarcus93))
- Fixed the first OpenCode prompt waiting for the event stream timeout when the OpenCode server was slow to become ready (by [@axsuul](https://github.com/axsuul))
- Fixed OpenCode v2 agents staying running after a question is dismissed or a tool permission is denied
- Fixed the Nix packages failing to start the daemon and to open terminals (by [@wongcallum](https://github.com/wongcallum))
- Fixed OpenCode v2 agents failing to start on the Nix packages
- Fixed each Zentlink skill appearing twice in Codex's skill list (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed a failed Codex image generation leaving no row in the chat (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed a denied Codex command or file edit keeping a running spinner after the turn ended (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed rewinding a legacy Codex chat failing with `unknown variant thread/rollback` on Codex 0.156 and newer (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed Codex custom prompt arguments containing `$` sequences reaching Codex altered (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed Codex structured output failing when the schema has a field named `properties`
- Fixed a Codex agent created without a thinking option losing its default effort after a daemon restart
- Fixed only one permission showing when Codex asks to approve two commands from one item
- Fixed Codex terminal rows reading only "Terminal" without the command on current Codex
- Fixed the composer showing the catalog default thinking level instead of the one the agent runs on
- Fixed the composer showing another model's label when the agent's model is missing from the loaded catalog
- Fixed the chat jumping back by several screens when scrolling up through older history on web and desktop
- Fixed images in chat shifting the text below them when they finish loading
- Fixed copying all the code in a chat code block sometimes including its ``` fence lines
- Fixed copying across a code block nested in a numbered list item renumbering the next item
- Fixed copying a chat selection across an image losing its alt text and source, or including the image when the selection started below it
- Fixed relative `path:line` file links in chat opening at the first line referenced for that file (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed PR comments with linked pictures showing raw HTML tags and losing the image link
- Fixed text typed by the browser tool appearing in your message box instead of the browser tab
- Fixed Astro expressions losing their colors after a nested template string
- Fixed downloading files whose names contain non-ASCII characters (by [@dillonzq](https://github.com/dillonzq), [@jasonhnd](https://github.com/jasonhnd))
- Fixed the PR panel, sidebar workspace status, and "Worked for" line showing English in other app languages (by [@dillonzq](https://github.com/dillonzq))
- Fixed French translations that read as word-for-word machine translation (by [@fxlelouarn](https://github.com/fxlelouarn))
- Fixed the desktop window not dragging from the workspace header after scrolling a long chat (by [@Zhou-Ruichen](https://github.com/Zhou-Ruichen))
- Fixed opening an agent on a touch screen in the desktop layout raising the on-screen keyboard (by [@dinhphieu](https://github.com/dinhphieu))
- Fixed Option+arrow, Cmd+arrow, and Cmd+Backspace line editing in the macOS terminal (by [@gpambrozio](https://github.com/gpambrozio))
- Fixed the daemon freezing when an Add Project directory search reached a folder whose read never returns (by [@lardissone](https://github.com/lardissone))
- Fixed a new worktree workspace being archived when its `zentlink.json` cannot be parsed (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed workspace script status not updating in other connected clients (by [@swbiggart](https://github.com/swbiggart))
- Fixed agents and terminals inheriting the voice library path, which truncated Git Bash's PATH on Windows (by [@hanh9898](https://github.com/hanh9898))
- Fixed dictation failing until the model was deleted by hand when the daemon stopped while extracting a local speech model (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed macOS hosts showing as `UNKNOWN` when the network supplies no hostname
- Fixed `zentlink daemon status` reporting a daemon in a Linux VM as stopped after the host wakes from sleep
- Fixed relay reconnects being ignored after a relay connection stalled before its handshake (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed `zentlink daemon run` exiting with "Daemon failed to start" when the program that launched it stops reading its output
- Fixed CLI commands crashing with `EPIPE`, and the Windows desktop app showing an error dialog, when their output stops being read
- Fixed daemon self-update on a linked global install giving the wrong reason for refusing
- Fixed daemon self-update failing for an npm install under a prefix other than npm's global prefix (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed opening an archived agent whose worktree was removed showing "Workspace unavailable" when the workspace had no recorded branch
- Fixed a failed send to an archived agent whose directory was removed taking it out of History
- Fixed a host's version staying stale on the host page after its daemon restarts (by [@bashrusakh](https://github.com/bashrusakh))
- Fixed Remote SSH hosts failing to connect to a password-protected daemon, with a new Daemon password field (by [@royenheart](https://github.com/royenheart))
- Fixed removing a host during its first connection attempt not stopping the connection
- Fixed a file upload started while reconnecting failing with `Connection changed during file upload`
- Fixed the centered New workspace form collapsing and overlapping when the keyboard opens on tablets (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed the Android sidebar jumping back to the top when reopened after selecting a workspace
- Fixed tapping the context ring and long-pressing a workspace tab doing nothing on native tablets (by [@JichenZhang](https://github.com/JichenZhang))
- Fixed iPad chat text keeping its old width after the pane resizes
- Fixed the context ring filling from three o'clock instead of twelve on web and desktop
- Fixed browser annotation screenshots capturing the wrong region when the app is zoomed
- Fixed the desktop app launching a `daemon status` process every second when no local daemon runs
- Fixed the `/` menu listing `/clear` and `/exit` in a draft before a project or model is chosen (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed `zentlink agent delete --all` and `--cwd` leaving archived agents behind (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed `zentlink agent` commands reporting a generic failure instead of `AGENT_NOT_FOUND` for an unknown agent ID
- Fixed `zentlink agent open` opening Desktop and exiting 0 for an agent that does not exist
- Fixed `zentlink restart` exiting with `RESTART_NOT_CONFIRMED` when provider checks take more than a second
- Fixed `zentlink schedule update --no-max-runs` and `--no-expires-in` failing before reaching the daemon (by [@Mar-garet](https://github.com/Mar-garet))
- Fixed `daemon.log` saying nothing when a resumed Claude agent's transcript is missing or cannot be read (by [@gabrielgiordan](https://github.com/gabrielgiordan))
- Fixed reloading a plugin adding `[System Error] Provider connection closed` to finished chats on its provider
- Fixed `zentlink plugin add .` looking for the plugin in the daemon's directory instead of the CLI's
- Fixed plugin settings screens on desktop having no way back to the Plugins page
- Fixed plugin client code failing to import npm packages that declare only `main` or `module`
- Fixed the SDK's `send()` and `run()` rejecting `activeTurnBehavior` in TypeScript (by [@wjxdy](https://github.com/wjxdy))
- Fixed bundling `@getzentlink/client` from npm failing with `Could not resolve "@getzentlink/relay/e2ee"`

## 0.10.3 - 2026-10-02

### Added

- Added a confirmation before a pairing link connects to a new host or to a saved host whose key or relay changed

## 0.10.2 - 2026-09-30

### Fixed

- Fixed OpenCode v2 turns longer than five minutes failing with `UND_ERR_HEADERS_TIMEOUT`
- Fixed the context meter staying empty during OpenCode v2 turns and disappearing after them (by [@mcowger](https://github.com/mcowger))
- Fixed OpenCode v2 question cards showing only the header and offering no typed answer
- Fixed OpenCode v2 patch edits from GPT models showing as a raw Patch card instead of an edit diff
- Fixed completed OpenCode v2 edits showing no diff

## 0.10.1 - 2026-09-29

### Added

- Added Claude Sonnet 5.5 for Claude Code 2.1.284 and newer (by [@yangqi](https://github.com/yangqi))

### Fixed

- Fixed OpenCode chats failing with "Variant unavailable" after switching to a model without the selected thinking level
- Fixed rewinding a Codex chat dropping its custom provider and Zentlink tools (by [@zbaibg](https://github.com/zbaibg))
- Fixed streamed replies joining lines of code blocks and Mermaid diagrams until the chat reloads
- Fixed a subagent opened from a split pane opening in a different pane
- Fixed archiving a custom Codex provider's agent leaving its session in Import session
- Fixed the `/` menu of a custom Codex provider with its own `CODEX_HOME` listing the daemon's prompts instead of its own
- Fixed a background `send_agent_prompt` returning `idle` for a prompt the agent accepted
- Fixed Windows file-link tooltips showing the full path for files inside the workspace
- Fixed terminal profiles that run `cursor-agent` showing the generic terminal icon

## 0.10.0 - 2026-09-28

### Added

- Added OpenCode v2 support, selected automatically from the installed `opencode` version (by [@karrots](https://github.com/karrots), [@dsingal0](https://github.com/dsingal0), [@gszep](https://github.com/gszep))
- Added task lists from rpiv-todo, pi-goal-x, and Pi's example todo extension to Pi chats
- Added subagent runs from pi-subagents, Tintinweb pi-subagents, and Gotgenes pi-subagents to the Subagents track
- Added rpiv-ask-user-question dialogs to Pi chats as one question form
- Added password checks to relay connections, rejecting an incorrect daemon password; a follow-up release will require the password
- Added a password field to Add host, pairing links, and QR pairing for password-protected daemons
- Added `relay://` connection strings to `zentlink daemon pair`
- Added OMP Ask option descriptions to question cards on OMP 17.4.2 and newer (by [@joeshull](https://github.com/joeshull))

### Changed

- Changed the CLI and desktop app to connect to a password-protected daemon on the same machine without asking for the password
- Changed a host rejected for its password to show "Password required" or "Incorrect password" on the host and Connections pages
- Reorganized Settings into General, Sidebar, Chat, Terminal, Browser, and Open location pages

### Fixed

- Fixed direct connections failing when the daemon password contains spaces or characters such as `@` or `/`
- Fixed existing OpenCode agents failing with `ECONNREFUSED` after the OpenCode server restarts
- Fixed messages OpenCode adds on its own appearing in the chat as if the user typed them
- Fixed the daemon stopping when `daemon.log` cannot be written, such as on a full disk
- Fixed the daemon crashing when opening an archived ACP agent whose worktree was removed (by [@qinkangdeid](https://github.com/qinkangdeid))
- Fixed existing workspaces missing from the sidebar after the app starts, including after later restarts
- Fixed agents on a custom Claude provider with its own `CLAUDE_CONFIG_DIR` opening with an empty chat after a daemon restart
- Fixed a custom Codex provider's sessions missing from Import session
- Fixed Update daemon and Restart in host settings failing when a provider's version check takes over 1.5s
- Fixed `zentlink --host <other daemon> run` failing with "Caller agent not found" from inside an agent session
- Fixed a Pi chat rewind going back further than the picked message after an earlier rewind
- Fixed a Pi chat rewind being undone when the daemon restarts
- Fixed Pi agents started without a model ignoring Pi's configured default model
- Fixed project skills in a new agent's `/` menu staying stale after the checkout switches branches
- Fixed slash commands missing from a new agent's `/` menu on custom ACP providers
- Fixed a parent agent receiving a child's finish notification twice after prompting the running child
- Fixed a blocking `send_agent_prompt` that outlasts its 30s wait never notifying the caller when the child finishes
- Fixed OSC 8 terminal links showing a navigation prompt and opening a blank Zentlink window (by [@liujin0506](https://github.com/liujin0506))
- Fixed the Theme menu not scrolling when plugin themes overflow the window
- Fixed a message from today's weekday last week showing only the weekday instead of its date
- Fixed `zentlink daemon set-password` exiting silently when stdin is not a terminal

## 0.9.2 - 2026-09-24

### Added

- Added structured Claude Code launch arguments for session configuration and plugins

### Improved

- Reduced background Git polling for repositories the watcher cannot observe
- Reduced Add Project directory search time on large home directories

### Fixed

- Fixed the daemon becoming unresponsive when ignored directories appear after a workspace opens (by [@Marcus172](https://github.com/Marcus172))
- Fixed daemon memory growing after client connections close
- Fixed a project folder ending in a space crashing the app on load (by [@L4XB](https://github.com/L4XB))
- Fixed workspace labels missing when an agent screen opens before the sidebar (by [@morven-ai](https://github.com/morven-ai))
- Fixed workspaces disappearing when their disk or network share is unavailable
- Fixed a failed session import making an archived worktree impossible to restore
- Fixed archived agent logs failing after Zentlink removes their worktree
- Fixed a newly created branch pushing to the default branch through an inherited upstream
- Fixed fork checkout pull requests disappearing from the workspace after refresh
- Fixed agent-created local workspaces accepting a missing path or file
- Fixed chat uploads replacing valid characters in original file names with underscores
- Fixed multi-select questions dropping checked options or a typed Other answer (by [@ThePharmer](https://github.com/ThePharmer))
- Fixed Android Back leaving the screen while a bottom sheet is open
- Fixed voice mode playing the thinking tone between spoken reply segments
- Fixed a Claude slash command sent with an attachment reaching Claude as plain text (by [@joecorkerton](https://github.com/joecorkerton))
- Fixed Claude rewind after a turn that received no response
- Fixed Claude rewind after a turn containing subagent messages
- Fixed repeated agent history after refresh when a durable timeline store is configured
- Fixed an OMP custom message ending a turn before the provider finished
- Fixed a stopped OMP turn appearing as a failed turn
- Fixed Stop refusing to settle a Pi or OMP agent whose runtime has exited
- Fixed OpenCode agents ignoring their configured permission rules (by [@gurvancampion](https://github.com/gurvancampion))
- Fixed Codex Default and Read-only modes sending approval requests to Auto-review (by [@HMWCS](https://github.com/HMWCS))
- Fixed Cursor agent creation after switching from a Fast model to one without Fast (by [@gengjiawen](https://github.com/gengjiawen))
- Fixed the Fast control missing for GPT-6 Sol and GPT-6 Luna in Codex (by [@basilk15](https://github.com/basilk15), [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed Claude's configured Fable model missing from the model picker (by [@noahg9](https://github.com/noahg9))
- Fixed ACP terminals started by the daemon using the wrong agent identity
- Fixed an agent's completed plugin session appearing failed after a daemon restart
- Fixed plugin reload crashing its subprocess while a provider session closes
- Fixed a failed plugin provider request crashing the daemon
- Fixed Hub executions being unable to title workspaces they create
- Fixed an invalid schedule file preventing the daemon from starting
- Fixed an empty `zentlink.pid` preventing the daemon from starting
- Fixed a recycled daemon PID preventing startup after a reboot
- Fixed daemon startup failing on `config.json` saved with a UTF-8 byte order mark
- Fixed background daemon startup errors missing from the reported log file
- Fixed CLI errors for invalid `config.json` omitting the file and failing field
- Fixed the CLI suggesting daemon startup after a password rejection
- Fixed Open in editor missing for a password-protected desktop daemon
- Fixed `zentlink permit ls --json` shortening request IDs needed by `permit allow` and `permit deny`
- Fixed a replica cache read spinning when its store keeps rejecting writes
- Fixed the MiniMax card showing a raw error for an inactive token subscription
- Fixed modified Backspace being rejected as a custom shortcut
- Fixed multi-step shortcuts failing when the app updates between steps (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed multi-step shortcuts failing when the second step holds a modifier
- Fixed rebound pane-focus shortcuts failing while typing

## 0.9.1 - 2026-09-22

### Added

- Added Opus 5.5 to the Claude catalog as its default model, with a 1M context window and Fast Mode, on Claude Code 2.1.280 and newer (by [@leonardourci](https://github.com/leonardourci), [@sebgalind0](https://github.com/sebgalind0), [@rp4ri](https://github.com/rp4ri))

### Fixed

- Fixed the sidebar keeping only recently changed conversations after the app reconnects to a daemon (by [@bagutzu](https://github.com/bagutzu))
- Fixed Import session offering only the newest 100 Codex conversations (by [@3ae3ae](https://github.com/3ae3ae))
- Fixed a Claude model whose ID carries a minor version, such as Opus 5.5, reverting to its major version in the composer once a turn finished

## 0.9.0 - 2026-09-22

### Added

- Added Cmd/Ctrl+F Find to file panes, with replacement in editable files
- Added Cmd/Ctrl+F Find to terminal scrollback
- Added Cmd/Ctrl+F Find to chat, including messages outside the loaded history window
- Added Jump to file to mobile Changes, opening the changed-files tree in a sheet
- Added automatic Pull request tab opening once per workspace when a PR is detected
- Added expandable plan cards, with rejected plans collapsed by default
- Added an attachment placeholder with a spinner while a selected file uploads
- Added match highlighting to the workspace, agent, project, and branch fields in History search

### Plugins

- Added plugin installation from npm, including scoped packages, versions, tags, and ranges
- Added `zentlink plugin update` with `--all`, `--check`, and `--yes`, showing the current and proposed revision before approval
- Added each plugin's description, source, and installed revision to Settings → Plugins
- Added an optional `serverId` to `navigation.openAgent()` and `navigation.openWorkspace()`
- Added host discovery through `useHosts()` and host-targeted SDK clients through `getZentlinkClient(serverId)`
- Added `openExternalUrl()` and `<ExternalLink>` for opening a URL outside Zentlink
- Added `navigation.openBrowser()` for opening a URL in a workspace browser on desktop
- Added a server settings handle returned by `registerSettings()` with `read()` and `subscribe()` (by [@mcowger](https://github.com/mcowger))
- Changed `assistant_message` transformers to receive the whole accumulated message on each update (by [@mcowger](https://github.com/mcowger), [@jegork](https://github.com/jegork))
- Changed `tool_call` transformers to receive every original call before Overview groups them
- Fixed a plugin session losing its host API permanently after its heartbeat lease expired (by [@gpambrozio](https://github.com/gpambrozio))
- Fixed plugin build commands failing with `spawn npm ENOENT` on Windows (by [@ABorakati](https://github.com/ABorakati))
- Fixed ACP text chunks without a `messageId` splitting one reply into a message per chunk (by [@L4XB](https://github.com/L4XB))
- Fixed nested provider subagents appearing as direct children of the root agent

### Changed

- Changed History search to keep results chronological in date buckets instead of reordering by relevance
- Changed workspace Restore to keep the archived agent selected, with its own Unarchive action
- Changed the workspace error screen's Retry to Reload, which reopens at the project picker
- Changed closing the last content tab to leave the New launcher instead of an unusable pane
- Changed `zentlink daemon start` to read persistent configuration; removed configuration flags fail with migration instructions

### Improved

- Bold, italics, strikethrough, inline code, and link labels stay formatted while a reply streams
- Reduced time to first voice audio from 4.80s to 0.95s on a three-sentence reply
- Reduced cold diff generation from 11.45s to 2.65s on a 213-file workspace
- Reduced desktop memory use, from 290.5 MiB to 152.1 MiB RSS in the Electron main process after loading daemon management
- Kept open chats subscribed across view eviction, app backgrounding, and reconnect
- Added reconnection and Updating messages status to the chat toast
- Kept the app responsive during large uploads by yielding between 128 KiB chunks
- Let resident browser pages idle between screenshots while the desktop window is hidden

### Fixed

- Fixed the daemon exhausting its heap in long conversations with cumulative tool output
- Fixed repeated submissions creating several workspaces or agents for one intent
- Fixed a crash loop after closing the last content tab in a workspace
- Fixed New Agent crashing when an enabled provider published duplicate model IDs
- Fixed long drafts growing behind the chat header on Android and iOS
- Fixed the Android composer growing taller when the keyboard closed
- Fixed the Android composer keeping its height after hold-to-delete emptied a draft
- Fixed New workspace setup content not moving up as the composer grows
- Fixed the Android timeline scrolling away when tapping or selecting text in a chat
- Fixed Paste image failing before an attachment reached the composer on Android
- Fixed provider and model pickers not responding on Android tablets (by [@cjcrjc](https://github.com/cjcrjc), [@mkuhl](https://github.com/mkuhl))
- Fixed Linux desktop packages launching without the Chromium sandbox
- Fixed `zentlink daemon stop` shutting down a daemon other than the selected one
- Fixed restored archived workspaces showing empty Changes and Commits
- Fixed a rejected plan appearing below the follow-up message that rejected it
- Fixed Cmd/Ctrl+F not opening chat Find while the composer had focus
- Fixed the linked pull request going undetected when a branch remote is a repository URL
- Fixed a plugin's filtered agent list replacing the app's own directory subscription
- Fixed an updated app rejecting daemons that lack independent subscriptions
- Fixed workspace and agent creation failing or leaving agent titles at "Loading…" on 0.8.0 and older daemons
- Fixed Cursor models showing another model's thinking options (by [@fidelix](https://github.com/fidelix))
- Fixed Pi model pickers offering thinking levels the model does not support (by [@mcowger](https://github.com/mcowger), [@therainisme](https://github.com/therainisme))
- Fixed Pi sessions reporting the requested thinking level instead of the one Pi applied
- Fixed voice-chat user messages showing the internal prompt wrapper instead of the transcript
- Fixed History and Command Center search matching a query assembled from letters in separate words
- Fixed workspace titles truncating early on touch layouts behind hidden diff stats
- Fixed the Explorer showing `+0 -0` and "No changes" while being dragged open
- Fixed the reconnect toast restarting its entrance animation when opening a saved chat
- Fixed raised shadows around Android file rows in the changed-files sheet

## 0.8.0 - 2026-09-10

Zentlink 0.8 adds plugin header buttons, custom providers, and richer chat components, alongside fixes for desktop updates and mobile keyboards.

**Before upgrading:** the macOS desktop app now requires macOS 13 or newer; Linux and Windows support is unchanged. Plugins written for 0.7 need the [0.8 migration guide](https://zentic.sh/docs/plugins/v0.8/migration), including separate client/server entries and the revised composer pill API.

### Added

- Added answer forms for Codex questions asked while the agent continues working
- Added Mark as unread to finished workspaces in the sidebar menu (by [@edihasaj](https://github.com/edihasaj))
- Added an in-app What's new sheet in the help menu, Settings → About, and desktop update callout
- Added Import session to the sidebar footer, History, and Command Center
- Added search, pagination, and workspace filtering to Import session
- Added sidebar item reordering and visibility controls in Appearance settings
- Added provider notifications from Pi extensions and OpenCode to the timeline (by [@trim21](https://github.com/trim21))
- Added a fullscreen Mermaid viewer on web and desktop (by [@gengjiawen](https://github.com/gengjiawen))
- Added Copy, Copy line, and Select all to the web diff context menu
- Added Gajae Code to the ACP provider catalog (by [@Yeachan-Heo](https://github.com/Yeachan-Heo))
- Added per-provider controls for disabling all or selected Zentlink tools (by [@mcowger](https://github.com/mcowger))
- Added explicit approval before running setup, automatic terminals, or scripts in fork pull request workspaces
- Added Hub follow-ups to existing agents, including archived workspace recovery
- Added provider catalog discovery to Hub executions

### Plugins

- Added custom providers with their own icons, settings, permissions, and timeline rendering
- Added provider session recovery after plugin reload (by [@mcowger](https://github.com/mcowger))
- Added custom timeline components and persisted timeline rows
- Added client slash commands that run without a provider turn
- Added plugin settings screens under Settings → Plugins
- Added lifecycle hooks for agent creation, turns, permissions, and archive events
- Added transforms for new agents' provider, model, environment, MCP servers, and workspace isolation
- Added header buttons and composer pills with actions, menus, custom popovers, and live updates
- Added custom modal bodies with scrolling, keyboard-aware inputs, and clipboard actions
- Added terminal creation, input, capture, and management to the SDK
- Added live project subscriptions through `zentlink.projects.subscribe()` (by [@omercnet](https://github.com/omercnet))
- Added permission responses through `agent.respondToPermission()` (by [@omercnet](https://github.com/omercnet))
- Added provider usage queries through `providers.listUsage()` (by [@ivanbrykov](https://github.com/ivanbrykov))
- Added supported Zentlink version requirements to plugin manifests
- Changed plugins to separate client and server entries with runtime-specific SDK imports (by [@liujin0506](https://github.com/liujin0506), [@panrafal](https://github.com/panrafal))
- Changed composer pill registration to use `button`, `registration.update()`, and `registration.remove()`
- Changed `zentlink plugin ls` to show runtime state, installed commit, and load errors without contacting a remote
- Fixed workspace plugin panels missing from the Explorer menu

### Changed

- Changed the desktop app to require macOS 13 or newer; macOS 12 stops receiving desktop updates
- Changed `--host` to a global CLI option: `zentlink --host <target> <command>`
- Changed the sidebar footer Home button to Import session
- Changed `zentlink hub init` and default `zentlink hub deploy` to use organization triggers in `.zentlink/triggers/`
- Changed Codex Fast availability to the supported model list, including GPT-6 Astra
- Changed CLI installs to resolve patched React 19.1.x releases (by [@liujin0506](https://github.com/liujin0506))

### Improved

- Reconnected every host immediately when returning to the app
- Smoothed mobile keyboard transitions by moving the timeline and composer together
- Reduced stalls when opening large diffs
- Reloaded only providers whose configuration changed
- Removed unsolicited timeline and catalog traffic from idle SDK connections
- Added macOS updater diagnostics to App Diagnostics

### Fixed

- Fixed macOS desktop updates closing the app without installing the new version
- Fixed the desktop updater reporting up to date before release manifests were available
- Fixed `zentlink restart` failing from the desktop-installed CLI on Linux `.deb`, RPM, and tarball installs
- Fixed the packaged macOS Dock icon rendering oversized
- Fixed the mobile terminal keyboard closing and reopening when using toolbar keys or Enter
- Fixed cached conversations and workspace lists failing to appear when live updates arrived during loading
- Fixed queued messages not sending after a turn completed while the app was in the background
- Fixed Codex reloads and follow-ups after workspace archive failing with an active-writer error
- Fixed repeated Claude compaction updates leaving extra Compacting rows spinning (by [@tomgrin10](https://github.com/tomgrin10))
- Fixed Pi agents stuck running after an extension-triggered turn (by [@mjakl](https://github.com/mjakl))
- Fixed delayed workspace creation navigating away after you switched elsewhere (by [@cleiter](https://github.com/cleiter))
- Fixed New workspace losing the selected model after creating a workspace
- Fixed a crash when the selected provider disappeared during workspace creation
- Fixed Codex model rows staying on Loading in the model picker (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed nested subagents appearing under the root agent instead of their actual parent
- Fixed repeated tool-call IDs across autonomous turns producing duplicate timeline rows
- Fixed Import session loading forever when one provider hung
- Fixed Import session ignoring Claude Code `/rename` titles
- Fixed importing a session creating a duplicate workspace for an already-open directory
- Fixed empty ACP sessions appearing in Import session
- Fixed restored terminal titles briefly showing Terminal before loading
- Fixed diff file headers lagging behind while scrolling on web and desktop
- Fixed Changes and its diff going out of sync when switching between Committed and Uncommitted
- Fixed Mermaid diagrams shrinking during streaming or becoming corrupted on reload
- Fixed Settings navigation retaining closed views in memory on desktop
- Fixed the file watcher missing nested directory changes on Windows
- Fixed daemon Git commands allowing a repository's `core.fsmonitor` to execute its own command
- Fixed terminal activity reporting for OpenCode 2 sessions (by [@mr-karan](https://github.com/mr-karan))
- Fixed the website offering downloads for the wrong platform before loading

## 0.7.2 - 2026-09-02

### Added

- Added active-turn steering for pi agents so new messages reach the running turn without interrupting it (by [@mcowger](https://github.com/mcowger))
- Added declared build commands and monorepo source paths for Git-hosted plugins

### Improved

- Reduced JS stalls while watching a streaming agent on mobile

### Fixed

- Fixed large and many-file diffs stalling or crashing while opening and scrolling
- Fixed mobile sidebar and explorer panels losing their settled position when a JS stall crossed the animation
- Fixed a single oversized assistant message crashing the timeline by capping rendered content at 32,000 characters
- Fixed Codex rewind failing on paginated threads with Codex 0.151 and later
- Fixed Escape closing an image preview also interrupting the running agent
- Fixed daemon stop and restart on Windows skipping graceful shutdown and orphaning agent processes
- Fixed OMP startup timing out at 10 seconds regardless of the configured RPC timeout (by [@Juns-g](https://github.com/Juns-g))
- Fixed completed turns without a visible prompt showing no completion time
- Fixed Explorer renames replacing an existing file when file identity metadata is unavailable

## 0.7.1 - 2026-09-01

### Added

- Added Claude Fable 5.1 with a 1M context window

## 0.7.0 - 2026-08-31

### Changed

- Changed the project license to Apache-2.0
- Changed Cmd/Ctrl+E to toggle Explorer visibility without selecting a view
- Changed the default mobile content text size from 15px to 16px

### Added

- Added plugin installation and updates directly from Git repositories
- Added plugin-defined timeline transformations and rendering
- Added SSH connections to existing remote daemons from Desktop and CLI (by [@reidlevesque](https://github.com/reidlevesque))
- Added workspace management and layout actions to the Command Center (by [@cleiter](https://github.com/cleiter))
- Added contextual composer-pill contributions for plugins
- Added host UI primitives for client plugins
- Added readable prompts, details, and results for Zentlink tool calls
- Added zoom and pan to workspace images and assistant timeline previews
- Added opening child folders directly in the preferred desktop editor (by [@caikovsky](https://github.com/caikovsky))
- Added host navigation from plugin surfaces to agents and workspaces (by [@omercnet](https://github.com/omercnet))
- Added host-rendered icons to plugin client surfaces (by [@omercnet](https://github.com/omercnet))
- Added semantic surface, border, success, and warning colors to plugin themes (by [@omercnet](https://github.com/omercnet))
- Added registered project listing to the public plugin SDK (by [@omercnet](https://github.com/omercnet))
- Added PR and MR number search to the Command Center (by [@cleiter](https://github.com/cleiter))
- Added session commands to agent SDK handles (by [@gpambrozio](https://github.com/gpambrozio), [@marvin-ambrozio](https://github.com/marvin-ambrozio))
- Added F-Droid release metadata and stable changelog generation (by [@antonok-edm](https://github.com/antonok-edm))
- Added Astro syntax highlighting to files, the editor, and diffs

### Improved

- Streamed assistant text at a steady visual rate instead of in arrival lumps (by [@Tommypop2](https://github.com/Tommypop2))
- Painted cached conversations before unrelated cache restoration and network loading
- Reused one OpenCode helper across ordinary agent sessions instead of spawning one per agent
- Batched GitHub pull request polling within the reserved API budget (by [@dezchai](https://github.com/dezchai))
- Added manual, action-required, and warning states to GitLab and Gitea checks (by [@nllptrx](https://github.com/nllptrx))
- Kept cold-start pull request status checks on the shared GitHub batch path

### Fixed

- Fixed the daemon crashing when a Claude or OMP JSONL process closes during a write
- Fixed Android first-message submissions crashing when the keyboard restarted during composer teardown
- Fixed long mobile drafts hiding composer controls behind the keyboard
- Fixed Android timelines shifting when tapping selectable text
- Fixed web and Electron composers losing focus after submission
- Fixed Android dictation leaving Bluetooth audio in call-quality routing after capture stopped
- Fixed dictation retries timing out after an abandoned partial transcript
- Fixed immediate dictation submissions omitting the newest speech segment
- Fixed the model selector crashing in iPad desktop layouts (by [@yzim](https://github.com/yzim))
- Fixed OpenCode child-session prompts missing from provider subagent timelines (by [@mcowger](https://github.com/mcowger))
- Fixed archived agents disappearing when opened from History
- Fixed restored workspace tabs entering reconciliation loops
- Fixed archived workspaces returning from durable cache
- Fixed Grok unified-billing accounts showing zero credits instead of weekly usage (by [@Lite-G](https://github.com/Lite-G), [@claude](https://github.com/claude))
- Fixed daemon reconnects stalling while Git processes were queued
- Fixed slow Pi and OMP startup requests timing out after 30 seconds
- Fixed commits and squash merges bypassing configured Git signing
- Fixed Android system navigation covering the Commits controls
- Fixed new agent work appearing as reopened tasks
- Fixed Markdown literal characters being replaced by typographic symbols (by [@cleiter](https://github.com/cleiter))
- Fixed rewinding long conversations replaying the complete rebuilt timeline
- Fixed rewound prompts remaining blank in the mounted iOS composer
- Fixed native plugin setup and async client callbacks failing on iOS
- Fixed ACP agents reporting the terminal capability as unavailable (by [@pmilanez](https://github.com/pmilanez))
- Fixed canceled Claude permission requests leaving stale permission cards
- Fixed plugin daemon sessions hiding agents from non-legacy providers (by [@omercnet](https://github.com/omercnet))
- Fixed manually admitted desktop updates disappearing during readiness checks
- Fixed mobile Changes and pull-request actions opening outside Explorer
- Fixed older desktop builds deleting settings written by newer builds (by [@cleiter](https://github.com/cleiter))
- Fixed composer height flashing after returning from Settings
- Fixed selected workspaces having no visible highlight in the Light theme (by [@wdaubney](https://github.com/wdaubney))
- Fixed the scrolling diff order disagreeing with the Changes tree (by [@cleiter](https://github.com/cleiter))
- Fixed incorrect Spanish translations for Close actions (by [@antonio](https://github.com/antonio))

## 0.6.1 - 2026-08-25

### Improved

- Command Center now matches partial multi-word queries in any order and ranks visible results by relevance (by [@cleiter](https://github.com/cleiter))

### Fixed

- Fixed upgrades placing persisted Side panel tabs inside Explorer instead of an ordinary side pane
- Fixed Escape leaving Settings open on desktop and web (by [@mcowger](https://github.com/mcowger))
- Fixed branch switches hiding the current pull request or arming auto-archive from an already-merged pull request

## 0.6.0 - 2026-08-25

### Changed

- Restored the dedicated Explorer sidebar with Files and Changes by default, replacing the empty user-directed Side panel introduced in 0.5.0
- Changed content opened to the side to use an ordinary closable workspace pane instead of the Explorer sidebar
- Restored the resizable combined Explorer dock on tablets

### Added

- Added per-action settings for opening files, changes, subagents, and pull requests in the main panel or on the side
- Added New tab and drag support for compatible files, diffs, agents, terminals, pull requests, and plugin panels in Explorer
- Added standalone Diff tabs while keeping an optional persisted inline-diff mode in Changes
- Added custom Windows and Linux window controls

### Fixed

- Fixed OpenCode turns failing when the first event-stream connection stalls during startup
- Fixed OpenCode prompts starting before the provider reports a ready connection

## 0.5.2 - 2026-08-24

### Fixed

- Fixed workspaces crashing on Android tablets and foldables in non-compact layouts (by [@jeid64](https://github.com/jeid64))
- Fixed app settings resetting when builds sharing a profile recognize different settings

## 0.5.1 - 2026-08-23

### Fixed

- Fixed multiline composers stopping resizing after workspace and agent transitions on iOS and Android

## 0.5.0 - 2026-08-23

### Added

- Added experimental trusted local plugins
- Added plugin-contributed application themes to Settings → Appearance (by [@ragokan](https://github.com/ragokan))
- Added a user-directed Side panel with independent tabs
- Added browser-style New tabs with an anchored pane-local chooser
- Added active-turn steering for Claude, Codex, and OpenCode (by [@mcowger](https://github.com/mcowger))
- Added workspace labels for sidebar organization and filtering (by [@cleiter](https://github.com/cleiter))
- Added live workspace change counts above active agent composers
- Added workspace panel, tab, and pane actions to the Command Center
- Added `zentlink project` to create, list, rename, and delete projects from the terminal
- Added `zentlink reload` to apply runtime-safe `config.json` changes without restarting the daemon
- Added Zentlink skill management to Host → Agents, including remote hosts
- Added project filtering to the sidebar display menu (by [@cleiter](https://github.com/cleiter))
- Added optional branch and project names on workspace rows
- Added drag-and-drop reordering for pinned workspaces
- Added one-click agent profile creation from the model chooser
- Added Android Studio to Open in editor (by [@caikovsky](https://github.com/caikovsky))
- Added MiniMax Code to the one-click ACP provider catalog (by [@hetaoBackend](https://github.com/hetaoBackend))
- Added Nix syntax highlighting (by [@Strainy](https://github.com/Strainy))
- Added Svelte syntax highlighting (by [@fiorelorenzo](https://github.com/fiorelorenzo))
- Added guided Hub setup that connects a daemon and deploys a compatible starter workflow

### Improved

- Restored cached projects, workspaces, agents, and timelines immediately while hosts reconnect
- Reduced workspace-switch stalls on desktop and Android with long chats
- Kept composer typing within the frame budget on web and desktop
- Kept large diffs responsive while expanding, scrolling, and commenting
- Kept large read-only source previews responsive with bounded rendering
- Removed complete-transcript disk rewrites from long-running agent timelines
- Added outcome summaries and failure-first grouping to pull request checks
- Moved subagent and task trackers into pills above the composer
- Simplified mobile agent configuration into one options sheet
- Opened summarized tool-call groups in live sheets on compact layouts
- Added separate Content text sizing for chat, the composer, Markdown, and review prose
- Updated Pi usage and context meters during active turns
- Changed Archive finished to archive every finished subagent in the track
- Changed automatic Setup tabs to appear only after workspace setup fails
- Changed Default send in Settings to a dropdown menu
- Added password-equivalent warnings to pairing links in the desktop app and CLI
- Corrected Russian UI translations and terminology (by [@timz](https://github.com/timz))

### Fixed

- Fixed CJK IME composition being cancelled in text fields and mobile terminals (by [@northsea4](https://github.com/northsea4), [@jimersylee](https://github.com/jimersylee), [@ZacharyZcR](https://github.com/ZacharyZcR), [@chulmin-dev](https://github.com/chulmin-dev))
- Fixed OpenCode turns failing when their event stream dropped
- Fixed OpenCode agents timing out during slow or plugin-heavy startup (by [@BrianAguilarWasco](https://github.com/BrianAguilarWasco))
- Fixed an unrelated merged pull request archiving a workspace
- Fixed Annotate element and Screenshot element doing nothing on loaded desktop browser pages (by [@dgk-dev](https://github.com/dgk-dev))
- Fixed repeated copy and fork footers after heartbeat runs
- Fixed Cursor plan usage on hosts signed in only through `cursor-agent` (by [@Lite-G](https://github.com/Lite-G))
- Fixed mobile composers retaining sent text after submission
- Fixed multiline composers retaining stale heights across workspace and draft lifecycles
- Fixed pull request checkout when the target repository is configured as `upstream` (by [@mcowger](https://github.com/mcowger))
- Fixed composer steers remaining unread while Claude or Codex waited on a permission (by [@cleiter](https://github.com/cleiter))
- Fixed Changes opening an empty comparison after checkout state changes
- Fixed Pi chats ending in an error state during a successful automatic retry
- Fixed Claude usage appearing unavailable when macOS Keychain contains multiple credential items (by [@t-benoit](https://github.com/t-benoit))
- Fixed provider usage checks overwriting Claude or Codex credential files (by [@danberindei](https://github.com/danberindei))
- Fixed active Codex agents failing to open when their native thread was archived outside Zentlink
- Fixed agents remaining impossible to stop after the provider had already settled their turn
- Fixed worktree creation rejecting Git-valid branch names containing uppercase letters, underscores, or dots
- Fixed project icons showing stale images in New Workspace
- Fixed malformed SVG project icons crashing the iOS app (by [@omercnet](https://github.com/omercnet))
- Fixed pinning a project's only workspace hiding its New workspace action (by [@yugui923](https://github.com/yugui923))
- Fixed workspace layout changes bypassing timeline retry backoff
- Fixed fresh installs resolving provider SDK versions that were not validated with the release

## 0.4.0 - 2026-08-13

### Breaking

- Removed `zentlink chat` and `zentlink loop`

### Added

- Added host-wide agent profiles for reusable provider, model, mode, thinking, and feature settings
- Added workspace file search to Cmd/Ctrl+P
- Added file and folder actions to Files and Changes (by [@nikuscs](https://github.com/nikuscs))
- Added interactive Mermaid diagrams to chats and Markdown previews (by [@dmeledon](https://github.com/dmeledon))
- Added live task progress above the composer and in the timeline
- Added a model setting for generated workspace titles, branch names, commits, and pull request drafts
- Added the supported `@getzentlink/client` TypeScript SDK
- Added provider installation diagnostics to the CLI
- Added workspace rename to the CLI (by [@martinhanzik](https://github.com/martinhanzik))

### Improved

- Added a centered reading layout and formatted YAML front matter to Markdown previews
- Added sidebar grouping to the Command Center (by [@cleiter](https://github.com/cleiter))
- Added every built-in theme to theme shortcuts
- Removed periodic Git polling for idle workspaces
- Set provider catalog refreshes to a configurable two-minute deadline

### Fixed

- Fixed terminal sessions being lost after host sleep or daemon worker stalls
- Fixed daemon hang when archiving a workspace
- Fixed New Workspace crash on Android when projects span multiple hosts
- Fixed provider cache exhausting Android local storage
- Fixed dictation recordings being lost during connection interruptions
- Fixed new workspaces reusing an existing worktree
- Fixed new worktrees ignoring the setup command saved in Project Settings
- Fixed new worktrees becoming dirty when the selected base contained a different `zentlink.json`
- Fixed removed hosts continuing to receive push notifications
- Fixed delegated-agent notifications stopping after permission prompts or workspace closure (by [@thomasvan](https://github.com/thomasvan), [@wilgon456](https://github.com/wilgon456))
- Fixed OMP agent startup when model catalogs exceed the protocol-v1 frame limit (by [@pi3123](https://github.com/pi3123))
- Fixed OpenCode models being unable to return to their default variant
- Fixed completed Codex subagents remaining marked active (by [@Strainy](https://github.com/Strainy))
- Fixed Codex compaction leaving turns marked as working (by [@edihasaj](https://github.com/edihasaj))
- Fixed Cursor usage with current Cursor logins (by [@QuteSaltyFish](https://github.com/QuteSaltyFish))
- Fixed SVG project icons rendering as blank on mobile (by [@colonelpanic8](https://github.com/colonelpanic8))
- Fixed crash when persisted cache was incompatible
- Fixed open delegated agents being archived with their parent
- Fixed agent creation when profiles carried modes unsupported by the selected provider
- Fixed Claude agents waiting on Zentlink's ten-minute MCP timeout
- Fixed Copy resume command for Hermes agents (by [@desmond-rai](https://github.com/desmond-rai))

## 0.3.1 - 2026-08-09

### Added

- Unassign keyboard shortcuts and see the effective bindings in shortcut help (by [@cleiter](https://github.com/cleiter))
- Choose a Pure black theme (by [@shrimpwtf](https://github.com/shrimpwtf))

### Improved

- Running agents use a clearer animated status ring (by [@cleiter](https://github.com/cleiter))
- Workspace Git updates stay responsive under file-watcher failures, heavy Git activity, and large shared-worktree repositories (by [@dwyanewang](https://github.com/dwyanewang))
- Kimi usage refreshes correctly and shows five-hour limits and reasoning levels (by [@UnbrokenHunter](https://github.com/UnbrokenHunter))
- Resize the desktop sidebar with touch (by [@colonelpanic8](https://github.com/colonelpanic8))

### Fixed

- Direct LAN connections work again on macOS
- Desktop update checks no longer report an error while platform downloads are still publishing
- Copied lists keep their markers across selection boundaries
- Switching hosts keeps the active project selected
- New Workspace keeps project and isolation controls inside the composer
- Session rename is reachable from the mobile sessions menu (by [@kaspesi](https://github.com/kaspesi))
- Desktop notification sounds play again (by [@gstamp](https://github.com/gstamp))
- Codex slash commands omit disabled skills (by [@jasonhnd](https://github.com/jasonhnd))
- Exact ignored file paths resolve correctly (by [@cleiter](https://github.com/cleiter))
- Claude question notifications summarize the requested input (by [@SihyeonJeon](https://github.com/SihyeonJeon))
- The crash screen stays readable and keeps its retry action reachable

## 0.3.0 - 2026-08-08

### Added

- New mobile terminal with text selection, copy, paste, and faster rendering
- Redesigned sidebar with clearer status colours and rows that are quicker to scan (by [@kaspesi](https://github.com/kaspesi), by [@nikuscs](https://github.com/nikuscs))
  - Choose what a sidebar workspace row shows: host, pull request, checks, and scripts
  - Name each host and give it a colour
- Search your history by workspace, agent, and branch
- Use Zentlink in Korean (by [@himomohi](https://github.com/himomohi), [@Kesta-bos](https://github.com/Kesta-bos))
- Run git and workspace actions from the Command Center
- Change model, reasoning, mode, plan, and fast from the Command Center (by [@kedrzu](https://github.com/kedrzu))
- Fork an agent while it's running (by [@kaspesi](https://github.com/kaspesi))
- Launch a terminal directly from New Workspace
- Jump between prompts in a chat
- Preview HTML files (by [@nicholas-salgueiro-britecore](https://github.com/nicholas-salgueiro-britecore), [@nickmaglowsch](https://github.com/nickmaglowsch))
- See Claude workflows in the subagent track
- Choose which orchestration skills Zentlink installs
- Approve all ACP tool calls with one setting
- Add custom HTTP headers to direct host connections
- Pick a local branch or its origin counterpart as the base for a new worktree (by [@mcowger](https://github.com/mcowger))
- Paste images from the clipboard on mobile

### Improved

- Provider data is cached in the client for a faster startup
- Recent chats stay live in the background, so switching back shows current messages right away
- Coming back to a workspace from Settings is faster
- Workspace Git status stays responsive in large repositories
- Zentlink runs fewer git processes on busy machines
- Copying part of an assistant response keeps its lists, links, and formatting (by [@cleiter](https://github.com/cleiter))
- See the full conversation from a native Claude subagent (by [@ebg1223](https://github.com/ebg1223))
- OpenCode subagents show their task, type, model, and token usage (by [@BrianAguilarWasco](https://github.com/BrianAguilarWasco))
- Pi delegated tasks show their lifecycle status
- Claude remembers model and thinking choices for new workspaces
- OMP context usage updates while a turn is running (by [@theslava](https://github.com/theslava))
- OpenCode reports background activity from its own busy status (by [@desflynn](https://github.com/desflynn))
- Desktop browser tabs keep their state through focus changes and automation
- New worktrees start from the tracked upstream branch
- Generated workspace titles describe the task
- Relay access is opt-in when you pair a device
- Voice mode releases the audio session when recording and playback stop (by [@kaspesi](https://github.com/kaspesi))
- Workspace suggestions skip Git-ignored data
- Reconnect messages distinguish daemon restarts from network interruptions
- The file viewer shows one accurate status when a file changes or is deleted
- The Nix desktop package is smaller (by [@colonelpanic8](https://github.com/colonelpanic8))
- The Nix desktop app uses the right icon on Linux and macOS (by [@colonelpanic8](https://github.com/colonelpanic8))
- Zentlink Desktop builds from the Nix flake on macOS (by [@colonelpanic8](https://github.com/colonelpanic8))

### Fixed

- Pi 0.84 agents no longer crash-loop on every prompt (by [@dundunHa](https://github.com/dundunHa))
- Workspace file watching no longer stalls the daemon
- Messages no longer duplicate or arrive out of order after a reconnect or resume
- Git status and diffs pick up changes in nested folders on every desktop OS
- Claude runtime failures report an error instead of leaving the workspace idle (by [@nickmaglowsch](https://github.com/nickmaglowsch))
- Claude replay no longer leaves stale running subagents (by [@cleiter](https://github.com/cleiter))
- The Fast toggle appears for Claude Opus 5 (by [@cleiter](https://github.com/cleiter))
- Agents stop with an error when their provider process exits
- Cancelling an OpenCode turn no longer breaks the next one
- ACP permission prompts no longer disappear mid-turn
- A workspace no longer looks idle while its native subagents run
- Terminal activity stops after an interrupted turn
- Windows terminals handle deferred startup failures without crashing
- Recreated workspace folders no longer remain incorrectly archived
- Restoring a merged workspace no longer leaves it inactive
- Switching workspaces no longer scrolls a chat away from where you were reading
- Images stay anchored while a conversation reloads
- Swipe and drag gestures work in the mobile sidebar
- Dictated prompts no longer disappear when you submit them
- The composer stays above the keyboard on Android
- Typing with an IME on mobile no longer loses composed text
- The composer toolbar no longer flickers when switching tabs
- Your selected project stays selected when you switch hosts
- Host connection choices stay selected through Settings and desktop refreshes
- The pull request panel updates after you switch branches
- New Workspace shows its isolation controls right away
- Sidebar shortcuts leave focus mode
- Agents started by the NixOS service no longer run in production mode (by [@shin-sakata](https://github.com/shin-sakata))

## 0.2.5 - 2026-07-30

### Fixed

- Fixed the Linux Debian package (by [@Neumannzc](https://github.com/Neumannzc))

## 0.2.4 - 2026-07-30

### Added

- Set an agent's thinking level from the CLI
- Switch projects while creating a workspace with ⌘P / Ctrl+P (by [@turtleDev](https://github.com/turtleDev))
- Open a project or workspace folder from the sidebar (by [@PTK030](https://github.com/PTK030))
- Flick up on the chat to dismiss the keyboard (by [@nllptrx](https://github.com/nllptrx))
- Custom providers can read the agent's working directory

### Fixed

- The same repository added on more than one machine appears as one project in the sidebar
- Idle agents keep their background work instead of shutting down when unused
- Desktop no longer crashes at startup while restoring your file tree
- Plan approval only shows the latest proposal
- Opus 5 appears once in the model list, with its full 1M context
- The context meter no longer blanks out partway through a conversation (by [@theslava](https://github.com/theslava))
- A very large working diff no longer drops your session (by [@nikuscs](https://github.com/nikuscs))
- Interrupting Pi no longer surfaces a stream error (by [@mcowger](https://github.com/mcowger))
- Grok usage shows again in Settings (by [@jasonhnd](https://github.com/jasonhnd))
- OMP models that report no context window now load (by [@astartsky](https://github.com/astartsky))
- Zentlink's own tools are available directly in OMP (by [@perezd](https://github.com/perezd))
- Codex finds the skills defined in your project (by [@dwyanewang](https://github.com/dwyanewang))
- Pull request comments containing HTML render correctly (by [@mcowger](https://github.com/mcowger))
- Self-hosted forge links keep their port (by [@muzhi1991](https://github.com/muzhi1991))
- The Linux AppImage launches when opened from your desktop (by [@stonegray](https://github.com/stonegray))
- Repository search works with older versions of the GitHub CLI

## 0.2.3 - 2026-07-27

### Added

- Manage workspace scripts from the CLI and agent MCP tools (by [@mcowger](https://github.com/mcowger))
- Copy terminal IDs from terminal tab menus
- Long Markdown lines wrap by default in the file editor

### Improved

- Desktop stops its managed daemon when you quit unless “Keep daemon running after quit” is enabled
- Remote terminal and file traffic uses less bandwidth over encrypted connections
- Workspace search now shows and matches project names (by [@cleiter](https://github.com/cleiter))
- Claude usage shows model-specific weekly limits (by [@cleiter](https://github.com/cleiter))
- OMP models show only the thinking levels they support (by [@bendavid](https://github.com/bendavid))

### Fixed

- Image uploads preserve the correct image format
- Large file views no longer disconnect the session
- Reaching the top of a chat loads the complete older history
- Parent agents stay available while child agents are working
- Stale client connections no longer exhaust daemon memory
- Pin and unpin shortcuts work when sidebar sections are collapsed (by [@cleiter](https://github.com/cleiter))
- `Shift+Tab` no longer changes a background agent’s permission mode (by [@cleiter](https://github.com/cleiter))
- Proxied services preserve ports in redirects (by [@cleiter](https://github.com/cleiter))
- Provider settings open correctly above the model selector
- Clicking the file editor correctly focuses its pane

## 0.2.2 - 2026-07-25

### Fixed

- Claude 5 models now use the correct context windows.

## 0.2.1 - 2026-07-24

### Added

- Claude Opus 5 is available

## 0.2.0 - 2026-07-24

### Added

- Work with pull requests and merge requests from GitLab, Gitea, Forgejo, and Codeberg (by [@nllptrx](https://github.com/nllptrx))
- Edit files directly in the web and desktop apps (by [@dwyanewang](https://github.com/dwyanewang))
- Oh My Pi (OMP) as a native agent provider (by [@ebg1223](https://github.com/ebg1223))
- Open the complete Changes view as a workspace tab (by [@nikuscs](https://github.com/nikuscs))
- Add files to chat directly from Files and Changes (by [@nikuscs](https://github.com/nikuscs))
- Browse workspace commit history and open individual commit diffs from Changes (by [@adradr](https://github.com/adradr))
- Switch models from the Command Center for active agents and new drafts (by [@kedrzu](https://github.com/kedrzu))
- Open existing agents from Zentlink links or the CLI
- Configure workspace service ports with a fixed range or external allocator (by [@mcowger](https://github.com/mcowger))
- Search keyboard shortcuts by action, note, or key combination
- Turn thinking off for supported Claude models
- Allow Pi's Max thinking level (by [@ByteTrue](https://github.com/ByteTrue))
- Open workspace files in more installed editors and file managers
- Remove individual custom providers from Settings

### Improved

- Improved model selection on mobile
- Selector popovers stay readable on iPad (by [@yzim](https://github.com/yzim))
- Projects, workspaces and chat syncing is more efficient
- CLI and MCP tools manage workspaces, agents, and schedules more consistently
- Pasted PR/MR links in the composer become auto-selected as a checkout option
- Make project creation more explicit
- Idle agents release processes automatically and resume when needed
- New Claude and Codex agents default to safer automatic approval modes when supported
- Permission and thinking changes made during a turn now show when they take effect
- Usage bars now warn as provider limits approach (by [@cleiter](https://github.com/cleiter))
- Workspace focus mode stays confined to the active workspace with a visible exit control
- Desktop installs the newest available update instead of a cached older release
- Remote daemon update failures now show specific recovery steps
- Agent history errors now appear immediately instead of after a timeout

### Fixed

- Terminal pairing QR codes remain scannable in narrow terminals
- Workspace creation stays responsive even with many active or archived workspaces
- Failed agent starts no longer leave provider processes running (by [@dwyanewang](https://github.com/dwyanewang))
- Completed OpenCode turns stay idle when late metadata updates arrive (by [@mcowger](https://github.com/mcowger))
- ACP image prompts no longer appear twice
- Web chats stay pinned to the latest message at non-default browser zoom
- Grouped tool-call loading animations display correctly
- Notifications now open the correct workspace and agent
- Archived agents can be restored directly from History
- CLI agent runs stay in the current workspace unless a new workspace is requested
- Reused branches no longer attach an unrelated merged or closed pull request (by [@nllptrx](https://github.com/nllptrx))
- Pi compaction waits for long summaries instead of reporting a false timeout (by [@jasonhnd](https://github.com/jasonhnd))
- Pi chats keep new messages aligned with the correct history after an idle agent resumes
- OpenCode follow-ups triggered by completed background work now remain visible
- Codex no longer shows the parent agent as a phantom subagent
- Oh My Pi background notices appear as task notifications instead of raw system text (by [@ebg1223](https://github.com/ebg1223))
- Local dictation now works in Nix-packaged installations (by [@yhori991](https://github.com/yhori991))
- The composer remains visible after submitting dictated text and returning to the app
- Desktop's dictation shortcut remains responsive after finishing a recording
- Projects can be renamed before their first workspace (by [@albertodeago](https://github.com/albertodeago))
- Settings keep showing a connected remote host when the local daemon is stopped (by [@dwyanewang](https://github.com/dwyanewang))
- Pinned workspaces no longer disappear briefly when reopening the compact sidebar
- Terminal panes no longer remain at 80x24 after focus or visibility changes (by [@cleiter](https://github.com/cleiter))
- Sign-in popups in the desktop browser now complete successfully
- Browser typing and shortcuts no longer submit the active Zentlink prompt
- Agent browser tabs remain controllable after switching workspaces
- Archived workspaces now show the correct Unarchive or Restore action
- Archived sessions can be reimported into the current workspace (by [@nikuscs](https://github.com/nikuscs))
- Browser shortcuts no longer appear where browser tabs are unavailable (by [@jasonhnd](https://github.com/jasonhnd))

## 0.1.110 - 2026-07-16

### Fixed

- Kimi and other ACP agents now stay marked as running while a response is actively streaming

## 0.1.109 - 2026-07-16

> **Important update notice**
>
> If you installed Zentlink Desktop 0.1.108, you need to [download and reinstall Zentlink manually](https://zentic.sh/download) to get this fix. The bug in 0.1.108 prevents its automatic updater from installing 0.1.109. Users on 0.1.107 or earlier can update normally.

### Fixed

- Zentlink Desktop no longer gets stuck connecting or loses native window controls after updating (by [@cleiter](https://github.com/cleiter))

## 0.1.108 - 2026-07-16

### Added

- Create a new project folder or clone a GitHub repository from Add Project (by [@mcowger](https://github.com/mcowger))
- Search for and open workspaces from the search menu
- Pin workspaces to the top of the sidebar (by [@half144](https://github.com/half144))
- Summarize tool calls in a single collapsed item with a new appearance setting (by [@mcowger](https://github.com/mcowger))
- Save browser cookies and site data across tabs and restarts
- Claude and Codex subagents now show their actual names, with a new option to archive finished Claude Code, Codex, and OpenCode subagents
- Fork chats from failed turns

### Improved

- Permission modes have clearer icons (by [@cleiter](https://github.com/cleiter))
- Desktop stays usable in narrower windows
- Sidebar controls stay in place when desktop panels open and close
- Typing in long drafts is smoother
- Codex terminal commands always appear in chat, even when they have no output

### Fixed

- New Workspace keeps your prompt and attachments when you switch projects or hosts
- OpenCode sessions close without crashing Zentlink (by [@mcowger](https://github.com/mcowger))
- Pi slash commands no longer leave chats stuck as running (by [@ebg1223](https://github.com/ebg1223))
- Background-agent updates now appear after the main reply (by [@1254087415](https://github.com/1254087415))
- Codex subagents no longer disappear from the Subagents track
- Forked chats open ready to edit in their new tab
- Zentlink Desktop opens normally after an interrupted shutdown
- Keyboard shortcuts now work with `-`, `=`, `;`, and `'` (by [@OnCloud125252](https://github.com/OnCloud125252))
- Codebuddy Code models now appear in the model picker (by [@park0er](https://github.com/park0er))
- Workspace search now includes OpenCode commands and workflows
- Nix installations now include the Zentlink web app (by [@liamdiprose](https://github.com/liamdiprose))

## 0.1.107 - 2026-07-13

### Added

- Inspect provider-created subagents and their live conversations from the Subagents track (by [@omercnet](https://github.com/omercnet))
- Fork chats with every supported agent provider

### Improved

- Add projects directly from New Workspace when none are configured
- New terminals open at the correct size immediately (by [@cleiter](https://github.com/cleiter))
- Sidebar footer actions now explain themselves with tooltips
- Codex shell tool calls show only the command being run
- Custom ACP providers keep file and terminal work in the agent environment by default
- ACP provider catalog updated to the latest registry versions

### Fixed

- Large tables no longer make iOS chats unresponsive
- Chat controls remain clickable near the scroll-to-bottom button
- Oversized tool output no longer slows or floods chat timelines
- Cross-provider subagents can use providers without mode settings (by [@githubbzxs](https://github.com/githubbzxs))
- Pi's internal metadata tasks no longer clutter normal session history (by [@githubbzxs](https://github.com/githubbzxs))
- Pi chats remain usable after canceling extension commands

## 0.1.106 - 2026-07-12

### Added

- Approve Codex MCP permission requests in Zentlink

### Improved

- ACP provider catalog updated to the latest registry versions

### Fixed

- Reduced mobile chat freezes and blank screens when switching workspaces while agents are streaming
- OpenCode sessions start reliably instead of occasionally losing the first turn (by [@mcowger](https://github.com/mcowger))
- Switching between workspaces no longer flashes a white screen
- Pi keeps your existing MCP tools and settings when Zentlink adds its own (by [@mcowger](https://github.com/mcowger))

## 0.1.105 - 2026-07-10

### Added

- Browse changed files as a collapsible folder tree or flat list (by [@cleiter](https://github.com/cleiter))
- Always expand agent reasoning with a new appearance setting (by [@mcowger](https://github.com/mcowger))

### Improved

- Project picker finds folders with fuzzy search and native desktop browsing
- Large workspace sidebars stay responsive
- Generated workspace names and Git text can use MiniMax M3 (by [@octo-patch](https://github.com/octo-patch))
- Cursor now exposes thinking and fast mode

### Fixed

- Codex stays active and streams correctly while subagents run
- Android audio interruptions no longer crash voice mode or leave dictation stuck
- Mobile sidebars stay in sync and retain swipe-to-open gestures
- Pi text-only models accept image prompts without breaking the session
- App render failures show a retryable recovery screen instead of a blank screen
- Pi context usage remains visible with older Oh My Pi versions (by [@theslava](https://github.com/theslava))
- Provider usage popovers no longer error when opened and closed quickly (by [@theslava](https://github.com/theslava))
- Mobile workspace menus hide desktop-only shortcut badges

## 0.1.104 - 2026-07-08

### Added

- Agents can drive the in-app browser with page snapshots, trusted input, dialogs, and tab controls
- Inspect, annotate, and send page elements from a browser tab to the agent (by [@huiliaoning](https://github.com/huiliaoning))
- Schedules screen to create and manage recurring agents
- Open a project from anywhere with Cmd+O
- Agents can rename workspaces after they understand the task
- Claude Ultra Code is available for supported Claude models
- ByteDance TRAE CLI available as an agent provider (by [@park0er](https://github.com/park0er))

### Improved

- Manage the built-in daemon from one place in desktop settings
- Scheduled and loop runs each get their own workspace in the sidebar
- Large provider and model refreshes load faster in the app
- Workspaces created by agents now get readable generated names
- Browser tabs opened by agents stay in the background until you switch to them
- Clearer cards when an agent asks a question (by [@cleiter](https://github.com/cleiter))
- Diagnostic reports include desktop app logs
- Zentlink's built-in tools take less context

### Fixed

- Renamed hosts keep their name after reconnecting
- Desktop finds your installed CLIs even when your shell is slow to start
- Restarting the daemon from desktop settings works reliably
- Restarting the daemon from the bundled CLI keeps it managed by the desktop app
- Web UI loads when the daemon is started from the bundled CLI (by [@yzim](https://github.com/yzim))
- Worktree setup scripts keep your PATH
- Docker images keep running during provider cleanup and diagnostics
- New Workspace drafts survive archiving a workspace
- Composer autocomplete stays open after switching screens
- Claude usage appears when a quota window has no scheduled reset
- New workspace action shows for non-git projects in the sidebar (by [@cleiter](https://github.com/cleiter))

## 0.1.103 - 2026-07-01

### Added

- Claude Sonnet 5 is available in the Claude model picker

## 0.1.102 - 2026-06-30

### Added

- Fork chats into a new tab or new worktree
- See workspaces from all connected hosts
- Daemon can now serve the web UI
- Run Zentlink from an official Docker image (by [@Herbrant](https://github.com/Herbrant))
- Update a daemon remotely from the app (by [@thedavidweng](https://github.com/thedavidweng))
- Configure separate OpenAI endpoints for speech-to-text and text-to-speech
- Drop files into any composer
- Show MiniMax usage in quota views (by [@ilteoood](https://github.com/ilteoood))
- Highlight C# code blocks (by [@dev693](https://github.com/dev693))

### Improved

- New Workspace opens from anywhere
- Project search shows loading progress
- Desktop update checks show clearer status
- Slow remote hosts time out less aggressively
- Pi waits longer for extension results (by [@theslava](https://github.com/theslava))
- Open file tabs refresh when you revisit them (by [@cleiter](https://github.com/cleiter))
- Web terminals scroll more smoothly (by [@TommyLike](https://github.com/TommyLike))

### Fixed

- Freshly added projects can be edited without restarting (by [@huiliaoning](https://github.com/huiliaoning))
- Large repos open more reliably (by [@jms830](https://github.com/jms830))
- Mobile restores the saved workspace on launch
- Agent prompts no longer rename workspaces
- Chat stays put when delayed history arrives
- Streamed chat images stay in order
- Chat actions stay below tool output
- Claude subagent narration stays out of chat
- Kiro slash commands and skills appear in Zentlink (by [@park0er](https://github.com/park0er))
- Agent lists survive stale project records
- Windows image previews handle drive-letter paths
- OpenCode closes cleanly on Windows (by [@agamotto](https://github.com/agamotto))
- Desktop file uploads keep their extensions
- Claude Code cleanup kills child processes (by [@TommyLike](https://github.com/TommyLike))
- OpenCode no longer indexes your home directory (by [@rex-chang](https://github.com/rex-chang))
- Packaged macOS CLI daemon no longer shows extra Dock icons (by [@yzim](https://github.com/yzim))
- `zentlink daemon status` works without loading agents
- PR worktrees show pushed state correctly

## 0.1.101 - 2026-06-26

### Added

- Copy a troubleshooting report from Settings when support needs host, daemon, provider, and log details
- Claude image tool results now render as images in chat
- Added Japanese (by [@sysCat64](https://github.com/sysCat64))
- Added Brazilian Portuguese (by [@Alcimerio](https://github.com/Alcimerio))

### Improved

- Provider diagnostics stay useful even when model discovery is slow
- Slow provider requests no longer make the app look disconnected
- Worktrees linked to differently named tracked branches find their PRs correctly
- Workspaces started from slash-command prompts get clearer names
- ACP provider catalog updated to the latest registry versions

### Fixed

- Pi no longer creates empty sessions while loading new-agent options
- Windows daemon status finds the daemon process more reliably
- OpenAI voice credentials no longer affect other OpenAI-backed tools
- Provider model lists no longer disappear during refresh

## 0.1.100 - 2026-06-24

### Added

- Cycle agent modes with Shift+Tab
- Select a custom Copilot agent when starting or mid-session

### Improved

- ACP provider catalog updated to the latest registry versions

### Fixed

- Claude no longer sends an extra API request after each message
- OpenCode no longer leaves stray background servers running after sessions end
- Slash commands and skills now load in OMP agents

## 0.1.99 - 2026-06-23

### Improved

- The PR panel now has a refresh button and clearer loading states
- Provider diagnostics and model lists now stay in sync

### Fixed

- ACP providers like Grok no longer show duplicate user messages
- Saved composer modes no longer reset while provider data is loading
- The right sidebar no longer gets stuck on mobile

## 0.1.98 - 2026-06-21

### Added

- See plan usage in-app for Claude, Codex, Copilot, Cursor, Z.AI, Grok, and Kimi (by [@ABorakati](https://github.com/ABorakati))
- Added Ultracode for Claude
- Detach a subagent to run it on its own
- Add a project without creating a workspace
- Add a setting to show branch names instead of titles in the sidebar

### Improved

- Mid-turn thinking and mode changes now say they apply next turn
- PR merge options name their method: squash, merge, or rebase (by [@mcowger](https://github.com/mcowger))
- A running agent's mode change is remembered for new agents
- Copy a provider's launch diagnostic in one tap

### Fixed

- OpenCode no longer scans your whole disk on macOS desktop
- Daemon no longer crashes when OpenAI speech has no API key (by [@mcowger](https://github.com/mcowger))
- Reopening an archived Codex agent no longer hangs
- Claude's context meter no longer jumps to subagent usage
- Claude's context meter fills from the first message in a new session
- OpenCode's mode picker now respects your disabled modes (by [@mcowger](https://github.com/mcowger))
- File links and @-mentions find files in dot-folders and deep paths
- Archiving a project's last workspace no longer makes it vanish
- Collapsed sidebar projects stay collapsed

## 0.1.97 - 2026-06-18

### Added

- **Simplify workspace model** — run multiple workspaces on the same code without a worktree, each with its own agents, terminals, and status
- **Reopen archived workspaces from History** — restore a past workspace even after its worktree was removed
- **Terminals show when their agent is working, idle, or waiting for input**
- **Attach files to agents on mobile**
- **Hide dotfiles in the file explorer** (by [@yuruiz](https://github.com/yuruiz))
- **Pin terminal, browser, and new-tab buttons to the tab row and sidebar**
- **Create a new workspace with a keyboard shortcut**

### Improved

- Workspace titles come from your first prompt and are shorter
- Copy a workspace's branch or path from its hover card
- Terminals stay smooth under heavy output
- Worktrees are removed when their last workspace is archived
- Finish notifications include subagent results
- Cursor lists only models you can select
- ACP provider catalog updated to the latest registry versions

### Fixed

- Brief daemon slowdowns no longer drop your connection
- Linux AppImage updates no longer hang on quit or delete the app (by [@xpufx](https://github.com/xpufx))
- Opening Providers settings no longer crashes on Android
- Coding-agent terminal shortcuts work on Windows
- ACP and Kimi sessions can be imported again (by [@wbxl2000](https://github.com/wbxl2000))
- ACP agents shut down without leaving orphaned processes (by [@yeshan333](https://github.com/yeshan333))
- Imported session previews show clean prompts
- Local pairing offers use the correct app URL (by [@aibaiiqpl](https://github.com/aibaiiqpl))
- The app no longer freezes from repeated provider re-probes
- Removing a project from the sidebar now removes the project itself instead of leaving it behind
- Workspace shortcut numbers no longer appear for the wrong key (by [@cleiter](https://github.com/cleiter))
- Chats no longer hang when a message contains unmatched backticks (by [@thaning0](https://github.com/thaning0))

## 0.1.96 - 2026-06-13

_This release only fixes an Android issue — desktop users don't need to update._

### Fixed

- On Android, the sidebar no longer reappears and gets stuck after you open a chat

## 0.1.95 - 2026-06-13

### Added

- **Attach any file to agents on desktop**

### Improved

- The git push button shows before merge actions when your branch is ahead
- SVG attachments are uploaded to disk
- Switching workspaces feels smoother

### Fixed

- Fixed cases where outdated GitHub data could be shown
- Uploaded images in PR comments and review threads now load in the PR panel
- Opening a project whose folder is missing shows a clear error
- The new workspace title moves out of the way of the keyboard
- Sidebars no longer open on their own on Android

## 0.1.94 - 2026-06-12

### Added

- **Attach pull request comments, reviews, threads, and failed check logs to chat from the PR panel**
- **Use Zentlink in Arabic, Chinese, English, French, Russian, and Spanish** (by [@chyendongnhanh338](https://github.com/chyendongnhanh338), [@dwyanewang](https://github.com/dwyanewang))
- **Create reusable terminal profiles from Host settings**
- **Open workspaces in Antigravity** (by [@krumpyzoid](https://github.com/krumpyzoid))

### Improved

- Claude skills appear in prompt autocomplete as you type
- Copy file paths directly from file preview tab menus
- PR status stays current after an agent merges a branch
- Workspace tabs stay fast by retaining only the active workspace screens

### Fixed

- Composer send shortcuts no longer conflict with other keyboard shortcuts
- Multi-question prompts advance one answer at a time
- Imported Pi sessions keep their original model and thinking settings (by [@thomasaull](https://github.com/thomasaull))
- Reconnecting to a desktop host keeps the saved shell and workspace route
- Worktree terminals no longer appear in parent workspaces
- Mobile reconnects show the welcome screen correctly

## 0.1.93 - 2026-06-10

### Added

- **Claude Fable 5 is available in the Claude model picker** (by [@0-Captain](https://github.com/0-Captain))

## 0.1.92 - 2026-06-10

### Added

- **Skills autocomplete inside prompts**

### Improved

- Provider catalog is inline in Host settings
- Manual update checks skip staged rollout delays
- CodeWhale replaces DeepSeek TUI in the provider catalog
- ACP provider catalog entries are updated for Cline, Codebuddy Code, DimCode, Factory Droid, Gemini, Nova, and Qoder
- OMP has its own icon and website page
- Model selector descriptions are clearer
- ACP provider errors show the provider's real failure message

### Fixed

- New Zentlink worktree branches can push their first commits
- Imported sessions no longer open blank or in the wrong workspace
- Windows Explorer opens the selected workspace instead of Documents (by [@bjspi](https://github.com/bjspi))
- Windows editor shortcuts installed as command shims launch correctly (by [@Peter7896](https://github.com/Peter7896))
- ACP providers that cannot use MCP servers can start correctly
- Removed hosts no longer leave host pages stuck connecting
- File preview links open in your external browser
- Chat stays pinned to the latest message while output streams
- The mobile composer send button no longer shifts while typing

## 0.1.91 - 2026-06-08

### Added

- **Open multiple desktop windows** (by [@arieel-ost](https://github.com/arieel-ost))
- **Open browser pop-ups and links inside workspace tabs**
- **Use the command center from mobile**
- **Add OMP as a provider**

### Improved

- New workspaces remember your last provider, mode, and thinking choices
- Git controls now default ready branches to pull requests and hide unavailable pull or push actions
- Desktop-managed hosts recover more reliably after stale daemon state
- Daemon status now explains authentication failures
- Project search skips Python virtual environments
- Config files can include `$schema` for editor help
- Claude MCP servers preserve always-load tool settings (by [@nodomain](https://github.com/nodomain))
- Claude profiles keep their configured models (by [@ilteoood](https://github.com/ilteoood))
- Provider loading can wait longer on slow machines (by [@nodomain](https://github.com/nodomain))
- The Kimi catalog entry now points to Kimi Code CLI (by [@wbxl2000](https://github.com/wbxl2000))
- ACP provider catalog entries are updated for Auggie, Claude Agent, Cline, Codebuddy Code, DimCode, Factory Droid, fast-agent, Gemini, GitHub Copilot, and Nova
- Local dictation crash reports show more useful details
- Daemon logs show why managed workers exit

### Fixed

- Pi compaction slash commands run correctly (by [@chyendongnhanh338](https://github.com/chyendongnhanh338))
- Auto-archiving still works after a merged PR branch is deleted
- Worktrees can check out existing branch refs correctly (by [@dixonl90](https://github.com/dixonl90))
- File downloads work when daemon password protection is enabled (by [@nodomain](https://github.com/nodomain))
- iOS markdown links are tappable again (by [@kaspesi](https://github.com/kaspesi))
- iOS markdown images render correctly
- Windows workspaces load their providers correctly
- Removing a localhost host stops its local daemon (by [@mcowger](https://github.com/mcowger))
- Provider settings sheets stack correctly
- The new workspace screen no longer opens behind the mobile sidebar
- Global agent listing works again
- OpenCode compaction summaries stay out of chat
- OpenCode agents sharing a workspace keep their own Zentlink tools

## 0.1.90 - 2026-06-04

### Added

- **Group the sidebar by status so workspaces waiting on you, ready to review, working, and done are visible at a glance**
- **Start a new workspace from the global sidebar button without choosing a project first**
- **Open the active file directly in your editor, file manager, or GitHub instead of only opening the workspace root** (by [@aaronzhongg](https://github.com/aaronzhongg))
- **Automatically archive clean PR workspaces after the PR is merged from host settings**
- **Desktop-managed Zentlink skills stay current after installing a newer desktop build**
- **Dart files and Dart code blocks are now syntax-highlighted**

### Improved

- Sidebar workspaces can be marked as read when they are ready to review or failed
- Child agents keep unattended permissions when delegated across providers
- Scheduled agents open with the real prompt and title instead of looking empty
- Git controls prioritize the action that gets a ready branch shipped
- Multiple agent questions are shown one at a time
- OpenCode questions with free-write answers show the typed response in Zentlink
- Delegated agent activity is visible on the parent workspace
- Sessions are ordered by latest activity
- ACP provider catalog entries are updated for Claude Agent, Cline, Codebuddy Code, Factory Droid, and Qoder

### Fixed

- Timeline catch-up no longer leaves older messages unloaded
- Markdown code in file previews renders correctly
- Long dictation retries no longer stall new audio
- Settings host picker navigation works from host settings pages
- Diff gutter rows stay aligned with changed code
- Mobile sidebar gestures stay responsive under load
- Compact sheets keep their footer and bottom spacing visible

## 0.1.89 - 2026-06-02

### Added

- **Open workspace services through public service proxy links** (by [@mcowger](https://github.com/mcowger))
- **Choose where new worktrees are created** (by [@mcowger](https://github.com/mcowger))
- **Desktop windows reopen at the same size and position** (by [@everton-dgn](https://github.com/everton-dgn))
- **Delegated agents can run independently and send recurring heartbeat updates**

### Improved

- Composer controls fit better in narrow panes
- Fork pull request badges stay visible in worktrees
- Cline in the ACP catalog is updated to v3

### Fixed

- Archiving a worktree finishes even if teardown hits an error (by [@mcowger](https://github.com/mcowger))
- iOS chat messages render bold, italics, strikethrough, and line breaks correctly (by [@outofrange-consulting](https://github.com/outofrange-consulting))
- Right-edge split pane resizing no longer clips (by [@everton-dgn](https://github.com/everton-dgn))
- Pi extension command output no longer hangs
- Delegated agents no longer appear in workspace alert counts

## 0.1.88 - 2026-06-01

### Added

- **Choose an app theme from the new Appearance settings**
- **Set a custom interface font**
- **Set a custom code font**
- **Adjust the interface text size**
- **Adjust the code text size**
- **Choose a syntax highlighting theme**
- **Keep cron schedules aligned to a chosen time zone** (by [@damselem](https://github.com/damselem))

### Improved

- Settings now has a flatter sidebar with a host picker
- Workspace tab switching is faster
- Compact composers now show context usage as a percentage
- Agent terminals opened in workspace subdirectories now appear with the rest of the workspace terminals
- macOS displays can idle normally while the desktop app is open (by [@fireblue](https://github.com/fireblue))
- Large generated diffs now show a clear too-large placeholder instead of trying to render the whole file

### Fixed

- Chat history catches up correctly around long-running tool updates
- Terminal panes keep the right size after splitting or resizing panes
- Restored terminal snapshots reflow correctly after the pane size changes
- Workspace scripts menus keep the right size after launching a service
- iOS chat messages no longer hide inline links, URLs, or linked file paths (by [@outofrange-consulting](https://github.com/outofrange-consulting))

## 0.1.87 - 2026-05-30

### Added

- Permission prompts from OpenCode subagents now surface in Zentlink so you can approve or deny them

### Fixed

- Fixed an intermittent Android crash while animated views were drawing
- Fixed mobile bottom sheets not reopening after being dismissed

## 0.1.86 - 2026-05-29

### Added

- **Launch Grok (xAI) as a coding agent**
- **Fast mode for Claude Opus**
- **Multilingual local dictation with the new Parakeet v3 speech model**

### Improved

- Edit, Write, and Read tool calls are now syntax-highlighted
- The model selector shows the error when a provider fails to load
- The About page shows the versions of connected host daemons
- Refresh git diffs on demand with a new refresh button
- Previews can open readable files outside the current workspace
- Projects without an icon now show a colored icon instead of a grey placeholder
- Auto-generated agent titles and worktree branch names now use your configured provider fallbacks (by [@mcowger](https://github.com/mcowger))
- Local dictation keeps its speech models out of the daemon, lowering its memory use

### Fixed

- On mobile, the whole composer now stays above the keyboard so the subagents track and draft pills no longer hide behind it
- The mobile agent timeline now catches up fully after reconnecting, so no messages go missing
- The slash command menu no longer shows /clear twice

## 0.1.85 - 2026-05-29

### Added

- **Opus 4.8 in the Claude model picker**, with a 1M-context variant

### Improved

- Archiving a worktree now keeps its agents under the archived list instead of removing them
- Archiving an agent cleans up any schedules targeting it

## 0.1.84 - 2026-05-28

### Added

- **Auto-accept tool calls for OpenCode agents**

### Improved

- Copy an OpenCode resume command to continue the session outside Zentlink
- Model selector lists every enabled provider, with a Retry button when one fails to load
- Provider settings are easier to search and manage
- Other agents connecting to Zentlink via MCP see the same providers, models, and modes as the app
- OpenCode Edit tool calls render as inline diffs
- Typing a slash command shows the best match first
- Daemon starts faster on workspaces with many git folders
- Markdown lists have tighter spacing
- Less jank when streaming agent responses
- User message footer controls align with the rest of the chat
- Agent mode controls use a cleaner monochrome treatment
- Compact layouts move the context ring to the footer right edge

### Fixed

- Allow selecting text in the chat on mobile (by [@muzhi1991](https://github.com/muzhi1991))
- Submitting a Pi question no longer looks like a second prompt opened (by [@yuruiz](https://github.com/yuruiz))
- Daemon memory leak from unbounded workspace git caches
- Provider diagnostics include the command override binary path
- OpenCode MCP servers connect correctly when the daemon binds to wildcard addresses
- Tool calls from MCP servers that return non-spec output no longer fail validation

## 0.1.83 - 2026-05-26

### Fixed

- Creating an agent via MCP now waits for it to actually start, so failures surface as a clear create error
- Scheduling an agent via MCP no longer rejects blank cadence placeholders
- Draft messages show the agent mode chip again on models without thinking options

## 0.1.82 - 2026-05-26

### Added

- **Rewind chat or files from any user message**
- **See the cumulative cost of an agent session**
- **Drop files onto the terminal to insert their paths**
- **Tap a file path in the terminal to open it in the workspace preview**
- **Approve OpenCode permissions for the whole session**
- **Workspace scripts now appear on the mobile header** (by [@ayhanmalkoc](https://github.com/ayhanmalkoc))
- Devin CLI in the ACP provider catalog (by [@Alcimerio](https://github.com/Alcimerio))
- OpenCode agents show their mode colors

### Improved

- Mobile terminal keyboard hides when you open a sidebar
- Tool activity for read, write, and OpenCode tools renders more consistently
- Compact workspace header actions are tidier
- Settings latency readouts are easier to scan
- Pull request merge is available as soon as GitHub reports the PR is ready

### Fixed

- Mobile slash command autocomplete no longer flickers or mis-layers
- Interrupting an OpenCode agent returns it to idle instead of showing an error
- Provider model selection per workspace is honored
- Draft composer keeps the permission mode you selected
- Terminal color queries no longer return malformed replies
- File links in chat no longer crash when a message contains a bare '%' (by [@Elliotwu-7](https://github.com/Elliotwu-7))

## 0.1.81 - 2026-05-24

### Added

- **Zentlink can now be installed as a web app from supported browsers**
- **Pi extension dialogs now appear as Zentlink permission prompts** (by [@yuruiz](https://github.com/yuruiz))
- Added community links and a home button to the sidebar

### Improved

- **Mobile terminals load faster and restore existing output more smoothly**
- Copying assistant messages preserves formatting
- Agent metadata fallback failures now log each provider attempt for easier debugging

### Fixed

- Android: slash command suggestions stay interactive when opened from the composer
- macOS: Alt+letter shortcuts work again
- Terminal panes no longer flicker during resize
- OpenCode MCP servers are injected once instead of being connected twice
- Import session no longer shows empty sessions
- Worktree archive status no longer reports false unpushed commits
- The `/exit`, `/quit`, and `/q` slash command aliases now show as one row
- Shortcut chord badges are readable in light mode
- Segmented controls show their track under every segment
- Sheet header search text is readable in dark mode

## 0.1.80 - 2026-05-21

### Fixed

- Opening dropdown menus no longer crashes on mobile

## 0.1.79 - 2026-05-21

### Added

- **Pi has been revamped with first-class support**
  - Runs through your installed Pi CLI, so your Pi extensions and configuration carry over
  - Pi agents can call Zentlink tools when you have the Pi MCP extension installed
  - Import a Pi session you started in the terminal
  - Copy Pi's resume command from any agent to continue the session in your terminal
  - Windows: Pi sessions match correctly across symlinked and junctioned workspace paths
- **New home screen with quick tiles for adding a project, importing a session, setting up providers, and pairing a device**
- **Create an agent directly into a fresh worktree that auto-archives when the run finishes**
- **Set a custom system prompt that applies to every agent you start**
- **Rename workspaces, terminals, and agent tabs**
- **DeepSeek TUI in the ACP provider catalog**
- **Kiro CLI in the ACP provider catalog** (by [@huhusmang](https://github.com/huhusmang))
- Catalog providers show their icons in the model picker
- Custom environment variables passed when creating an agent now reach the agent process
- NixOS module supports the public TLS option for self-hosted relays (by [@yzx9](https://github.com/yzx9))

### Improved

- **Stale host connections recover automatically without a manual refresh**
- Zentlink opens to the workspace you were on last time you used it
- Workspaces remember which editor you opened them in
- Outdated daemons now suggest an upgrade when they receive a command they don't understand
- Voice mode is hidden while an agent is running
- Agent file-link tooltips show the full resolved file path
- Workspace git status refreshes less aggressively in the background

### Fixed

- macOS desktop no longer freezes after the display wakes from sleep
- Windows: Codex picks up the Microsoft Store install correctly (by [@32r4](https://github.com/32r4))
- Workspace selection survives a daemon restart
- Cursor agents wait for slash commands to load before listing them (by [@chrisbanes](https://github.com/chrisbanes))
- Codex sub-agents keep running through transient child process errors (by [@xy-plus](https://github.com/xy-plus))
- iPad terminals send Ctrl+C correctly from a hardware keyboard (by [@samatar26](https://github.com/samatar26))
- Git filenames with non-ASCII characters render correctly (by [@samatar26](https://github.com/samatar26))
- Paste shortcuts work on Dvorak keyboard layouts (by [@qin-nz](https://github.com/qin-nz))
- Claude file links resolve correctly for projects whose paths need SDK encoding
- Duplicate Claude result text no longer appears in chat
- Dynamic UI styles no longer leak CSS rules across the page
- Relay handshakes reject sessions that try to change encryption keys mid-flight (by [@joaosa](https://github.com/joaosa))

## 0.1.78 - 2026-05-18

### Improved

- **Mobile model selector is faster and more straightforward** Picking a model, mode, or thinking option takes fewer taps

### Fixed

- Splitting a pane no longer loses your scroll position
- Typing in mobile sheets no longer flickers
- Sheets on mobile web no longer crash when swiped to dismiss

## 0.1.77 - 2026-05-18

### Added

- **Slash commands to end and restart an agent**
- **Syntax highlighting for code blocks in chat**
- **Copy button on code blocks in chat**
- **Configurable terminal scrollback** (by [@32r4](https://github.com/32r4))
- Assistant file links open at a specific line range when one is included
- Mode icons appear in the agent status menu (by [@32r4](https://github.com/32r4))
- MCP exposes schedule update, logs, and run-once tools (by [@skevetter](https://github.com/skevetter))
- Self-hosted relays can use a different TLS setting for the public endpoint (by [@yzx9](https://github.com/yzx9))

### Improved

- User messages now have a distinct bubble fill for clearer chat hierarchy
- Closing a tab returns to its parent tab
- Diff rows show the full file path on hover (by [@Myriad-Dreamin](https://github.com/Myriad-Dreamin))
- The CLI shows the remote daemon host when `ls` cannot connect (by [@mturac](https://github.com/mturac))
- Nix install of the daemon is smaller (by [@ixxie](https://github.com/ixxie))
- Nix install honors home-manager profile paths when inheriting the user PATH (by [@ixxie](https://github.com/ixxie))

### Fixed

- OpenCode probes no longer create empty sessions
- OpenCode custom commands no longer hang
- OpenCode session imports succeed across more environments
- Native diff rows expand correctly (by [@bolasblack](https://github.com/bolasblack))
- Mobile sidebar interactions work correctly on web (by [@nikuscs](https://github.com/nikuscs))
- Mobile web drag gestures fire reliably (by [@nikuscs](https://github.com/nikuscs))
- Mobile web drag-and-drop activates correctly (by [@nikuscs](https://github.com/nikuscs))
- iOS Safari no longer zooms when focusing the composer (by [@nikuscs](https://github.com/nikuscs))
- Enter behavior in the mobile web composer is consistent (by [@nikuscs](https://github.com/nikuscs))
- Composer no longer flickers when resizing with long prompts
- Inline code links in assistant messages open the correct file
- Host switcher popover is wide enough to show host names (by [@kongjiadongyuan](https://github.com/kongjiadongyuan))
- Windows: importing existing sessions matches paths correctly (by [@kj1534](https://github.com/kj1534))

## 0.1.76 - 2026-05-15

### Added

- **Chat timestamps and turn durations** Every message shows when it was sent, and each turn surfaces how long the agent took
- **Auto Review permission mode for Claude Code and Codex** Agents stop after each assistant turn for review instead of running unattended (by [@bolasblack](https://github.com/bolasblack))
- Surface Codex's context compaction events and the `/compact` command in chat
- Optional auto-archive for worktrees once their PR merges
- Paste a GitHub PR or issue URL into the composer to attach it as context
- Surface GitHub auto-merge actions in the PR hover card
- Show all PR check counts in the PR hover card
- Rename a project to disambiguate duplicates that share a folder name
- Confirm before archiving a worktree with uncommitted or unpushed work
- Claude Code now picks up models from `~/.claude/settings.json` so custom model lists show up in the model picker
- Local Claude Code settings (`.claude/settings.local.json`) apply per workspace
- Diagnostics for generic ACP providers surface in the model picker
- Allow setting fast mode for Zentlink subagents (by [@kongjiadongyuan](https://github.com/kongjiadongyuan))

### Improved

- Surface Claude error messages in chat instead of ending the turn silently
- Workspace checkout picker auto-selects when a single PR is attached
- New workspace flow honors the currently checked-out branch when branching off (by [@sbtobb](https://github.com/sbtobb))
- OpenCode models from console subscription providers now appear in the model picker (by [@t2o2](https://github.com/t2o2))
- Cursor model picker reflects the models advertised by the Cursor ACP client (by [@chrisbanes](https://github.com/chrisbanes))

### Fixed

- iPad hardware Enter submits the composer (by [@kongjiadongyuan](https://github.com/kongjiadongyuan))
- PR status falls back to a non-checks query for fine-grained GitHub tokens (by [@32r4](https://github.com/32r4))
- ACP errors display as readable text instead of `[object Object]`
- OpenCode no longer hangs on retry when the upstream provider stalls
- Worktree ahead count is correct when the upstream branch has been deleted
- Branch-off worktrees track the correct upstream
- File changes view works on empty repositories with no commits yet
- Assistant message file links open the correct file
- Default thinking option matches the selected model's capabilities
- Shift+Enter works again in terminal input modes
- Duplicate project entries no longer appear after reopening a project
- Pi-backed sessions recover after a Copilot 413 instead of staying stuck
- Skip probing unrelated executable candidates when launching agents
- Relay E2EE reconnects cleanly under racing connect/disconnect
- Workspace kind stays in sync with project kind after reconfiguration
- zsh integration files install with usable runtime modes
- MCP worktree cache refreshes after create and archive (by [@kongjiadongyuan](https://github.com/kongjiadongyuan))

## 0.1.75 - 2026-05-12

### Added

- Set the speech-to-text language used by dictation and voice mode from settings

### Fixed

- Codex resume failures now surface as explicit errors instead of leaving the agent silently stuck
- Custom providers extending Codex now route correctly when they set a custom `OPENAI_BASE_URL`
- Fixed Copilot's **Allow All** mode (renamed from Autopilot)
- Desktop: daemon startup no longer fails when a stale PID file is left next to a still-running daemon (by [@biaoma-ty](https://github.com/biaoma-ty))
- iPhone HEIC photos now attach correctly from the image picker
- Scheduled agents now archive automatically after each run
- Windows: Codex command summaries trim `pwsh`, `powershell`, or `cmd` wrappers (by [@32r4](https://github.com/32r4))
- iPad: settings sidebar and main sidebar respect the top safe area in wide layouts (by [@kongjiadongyuan](https://github.com/kongjiadongyuan))

## 0.1.74 - 2026-05-11

### Fixed

- **OpenCode agent turns no longer stall** Zentlink now follows OpenCode's global event stream, so turns stream reliably without falling back to fragile recovery paths

## 0.1.73 - 2026-05-10

### Fixed

- **OpenCode agents work again on OpenCode 1.14.42+** (by [@atomlink-ye](https://github.com/atomlink-ye), [@plutofog](https://github.com/plutofog))
- Web: opening a workspace no longer hangs in browsers without `crypto.randomUUID` (by [@cokekitten](https://github.com/cokekitten))
- Codex sub-agent child tool calls now report a final failure state instead of staying as "running"
- Old relay pairing URLs without an explicit TLS flag work again
- macOS: the tab-jump shortcut no longer collides with system shortcuts (by [@nikuscs](https://github.com/nikuscs))
- Web: the composer no longer triggers a bottom-sheet keyboard on desktop browsers (by [@nikuscs](https://github.com/nikuscs))
- Windows: git operations no longer flash a console window on each invocation
- File explorer no longer follows symlinks outside the workspace root (by [@joaosa](https://github.com/joaosa))
- Desktop only opens external URLs via http(s) and mailto schemes (by [@joaosa](https://github.com/joaosa))
- MCP debug request logs now redact request bodies (by [@joaosa](https://github.com/joaosa))

## 0.1.72 - 2026-05-10

### Fixed

- **Codex approval prompts no longer hang** Fixes a regression introduced in 0.1.70 where Codex agents would wait forever on command and file approvals — the prompt never reached the app and the agent stayed stuck in "running"
- **Windows: daemon no longer crashes when Codex emits non-JSON output** Localized stdout lines from the Codex CLI are now ignored instead of taking down the daemon worker
- Drag-and-drop images onto the new workspace screen now works
- Archiving a worktree from the toolbar redirects you immediately instead of leaving you on the dead screen for a beat
- Pi-backed sessions now shut down cleanly when you close them, releasing extension resources on the Pi side

## 0.1.71 - 2026-05-09

### Added

- **Import existing Claude, Codex, and OpenCode sessions** into Zentlink — pick up a conversation you started in the terminal and keep going from the app, with the full timeline
- **Subagents now appear in a collapsible section above the composer** so you can jump into agents your main agent spawned
- Merge a pull request directly from the checkout pane
- Customize the per-project prompts Zentlink uses to auto-generate agent titles, branch names, commit messages, and pull request descriptions
- Open an empty workspace without typing a prompt first
- Project settings are now grouped with inline links to the relevant docs
- Rich context menu on desktop — copy link, copy image, and spellcheck suggestions
- Archiving a Codex-backed agent now archives the underlying native Codex thread too (by [@32r4](https://github.com/32r4))

### Improved

- Opening a workspace auto-focuses the agent that needs your attention
- An unattended agent that spawns a sub-agent on a different provider via MCP now starts the sub-agent in unattended mode too

### Fixed

- iOS project picker now submits the typed path
- System messages and chat mentions routed to multiple agents now reach every recipient consistently
- Clicking a Markdown link in agent output no longer reloads the desktop app on top of opening the link
- macOS desktop tab-jump shortcuts now use Cmd+Option+1-9, avoiding conflicts with Option-based international keyboard characters such as `@`

### Security

- Local state files (daemon keypair, stored credentials, persisted config) are now readable only by the owning user (by [@joaosa](https://github.com/joaosa))

## 0.1.70 - 2026-05-08

### Breaking

- **Claude agents now require `claude` on your PATH** Install Claude Code globally (`npm install -g @anthropic-ai/claude-code`) before running a Claude agent — Zentlink no longer ships a bundled fallback binary. Same posture as Codex and OpenCode, and shrinks the desktop install by ~210 MB per platform

### Added

- **One-click ACP providers** — add Cursor, Hermes, Qwen Coder, Kimi Code, and other ACP agents from a built-in catalog instead of writing config by hand
- Codex `/goal` slash command — set or update the goal mid-turn while a Codex agent is running
- Claude's Sonnet 4.6 1M context model is now selectable in the model picker
- Detect GitHub issue and PR URLs pasted into the composer search
- `zentlink worktree create` CLI command, with parity to the MCP `create_worktree` tool
- `zentlink schedule update` to edit a schedule in place without recreating it
- `zentlink schedule run-once` for cron-style triggers, plus `--mode` on `schedule` and `loop`. Background runs now default to unattended mode
- Projects settings now lists workspaces from any remote — GitLab, Gitea, Bitbucket, self-hosted, and SSH-style URLs, not just GitHub (by [@krumpyzoid](https://github.com/krumpyzoid))

### Improved

- Skills now install, update, and uninstall on demand instead of silently auto-syncing on every desktop launch
- Self-hosted relays can opt into `wss://` for TLS connections
- Workspace open targets only show options reachable from the current daemon
- Combobox search matches model descriptions, not just names
- Codex image attachments render inline as path markdown
- Subagent task notifications no longer clutter the parent agent's timeline
- Voice mode: quieter thinking tone and small UI polish
- Settings sidebar order: Projects now appears after General
- Electron upgraded to 41.2.0 for the desktop app

### Fixed

- **Claude agent: daemon no longer crashes mid-turn** when the underlying SDK fires a stray control message after the connection has been torn down
- **Windows:** Terminals start reliably and shut down cleanly without leaving stuck processes behind
- **Linux:** Workspace file watchers no longer storm with events on busy working trees, fixing CPU spikes on large repos (by [@312223105](https://github.com/312223105))
- ACP-based agents launch terminal shell commands reliably (by [@ebg1223](https://github.com/ebg1223))
- Checkout shortstat now counts untracked files (by [@somus](https://github.com/somus))
- Relay endpoints on port 443 use TLS automatically (by [@caoer](https://github.com/caoer))
- Desktop CLI passthrough TTY handling — interactive commands now behave correctly when launched from the desktop app
- The CLI honors the `ZENTLINK_PASSWORD` environment variable for password-protected daemons
- Daemon shutdown terminates all child processes cleanly using tree-kill
- Agent spawn paths handle missing executables and unusual install layouts more reliably
- OpenCode now forwards provider retry errors instead of silently swallowing them
- Codex import no longer reverts to the wrong default mode
- Pane keyboard shortcuts no longer fire while you're typing in an editable field
- Cold workspace URL navigation now lands in the correct sidebar entry on web
- Workspace navigation regression on web fixed
- Duplicate workspace shell navigation eliminated
- The 'Update installed' callout no longer flashes incorrectly
- Browser pane reload focus and devtools handling
- MCP terminal capture now includes scrollback
- Worktree branches no longer get renamed when an agent is created against an existing worktree from MCP
- Creating an agent in a subdirectory of a registered workspace now runs in that subdirectory instead of jumping up to the parent
- Non-GitHub project display names are derived from the remote owner/repo instead of the local path
- Desktop IPC wrapped in shared mutation/query hooks, fixing stale state and intermittent failures
- `zentlink schedule create --host` now requires `--cwd` to avoid running schedules in the wrong directory
- `zentlink schedule create --every` runs once immediately by default, then on the configured interval
- MCP `create_agent` validates the requested mode and refuses silent cross-provider inheritance

## 0.1.69 - 2026-05-05

### Fixed

- Zentlink now recovers automatically when an internal daemon process crashes — your agents stay connected instead of getting stuck and you don't have to restart anything
- Answering an interactive question from a Claude agent now reaches Claude correctly instead of being dropped (by [@somus](https://github.com/somus))

## 0.1.68 - 2026-05-05

### Fixed

- The desktop app no longer fails on first launch after a fresh install

## 0.1.67 - 2026-05-03

### Fixed

- Archiving a worktree or workspace feels instant instead of waiting on the daemon, with automatic rollback if it fails
- The built-in daemon toggle in desktop settings now actually takes effect
- Desktop settings no longer reset on app launch after a legacy migration
- Desktop daemon startup failures now surface on the splash screen and respond to retry, instead of leaving the app silently stuck
- Internal LLM calls (branch names, commit messages, PR text) no longer leave behind ephemeral agent sessions in your provider history

## 0.1.66 - 2026-05-03

### Fixed

- Streaming markdown preserves trailing newlines so paragraph spacing stays correct while the agent is still typing
- Agent initialization failures surface within 30 seconds instead of 5 minutes
- Terminals reply to ANSI cursor-position queries, so tools that ask for cursor location no longer hang

## 0.1.65 - 2026-05-03

### Added

- **In-app browser** — open a real web browser in any workspace to test your app (by [@jasonkneen](https://github.com/jasonkneen))
- Inline review comments in the git diff pane. Tap a line number to start a comment
- Sub-agent activity is now shown for Codex, OpenCode, and Claude (by [@thisisryanswift](https://github.com/thisisryanswift))
- Pull and push your branch in one step from the git actions menu in the changes pane
- Resume existing agent sessions with `zentlink import --provider <name> <id>`
- Password authentication and SSL support for daemon connections
- Connect to a daemon via relay using a pairing offer URL from the CLI
- **Windows:** Native ARM64 builds are now available
- Bundled Zentlink skills now refresh automatically on desktop app launch

### Improved

- Codex streaming feels more responsive — message boundaries are preserved and output arrives sooner
- Terminal sessions run in a dedicated worker process for better stability
- New worktree branch names are derived from your prompt and attachments instead of a generic placeholder
- Review comment UI is cleaner and easier to scan
- The daemon's `/api/status` endpoint is now protected by password auth when one is configured

### Fixed

- **Apple Silicon Mac:** The desktop update pipeline now publishes manifests atomically, closing a race that could install the Intel build on Apple Silicon Macs and cause 100%+ renderer CPU usage. Affected users will self-heal — electron-updater's Rosetta detection migrates back to arm64 on the next update poll
- **Linux:** `.deb` and `.rpm` packages now show as `Zentlink` in the dock and process list instead of `Zentlink.bin`. `--no-sandbox` is now scoped to AppImage only, matching VS Code's sandbox handling
- **Windows:** Git diff commands no longer break on paths with special characters
- Cursor CLI and other ACP custom providers launch reliably
- Daemon stays up when WebSocket clients disconnect mid-stream, and crashes now write a fatal log entry instead of disappearing silently (by [@yuruiz](https://github.com/yuruiz))
- Long agent timelines reconnect cleanly over the relay instead of looping through disconnects while catching up (by [@fireblue](https://github.com/fireblue))
- Agent timelines refresh with smaller catch-up requests when you reopen an agent
- Terminal snapshots flush reliably before clients reconnect
- Workspace reconnects avoid unnecessary refresh work when the focused workspace is already current
- Voice dictation keeps recording when the agent tab loses focus
- OpenCode mode picker now lists agents available in every mode (by [@thisisryanswift](https://github.com/thisisryanswift))
- Codex plan approval panels no longer duplicate
- Imported agents display the correct title immediately
- OpenCode surfaces invalid mode/model errors instead of hanging
- Archived worktrees stay hidden without flashing back into the list
- Web dropdown menus no longer resize unexpectedly
- The visible changes pane keeps in sync with the working tree diff
- Tool detail rows on the timeline are selectable again
- `zentlink.json` parse errors in setup, teardown, and terminal actions now surface a clear error instead of failing silently
- Diff gutter line numbers were shifted one row out of alignment in some cases on web
- Streamed agent output reconciles cleanly when the timeline hydrates mid-turn
- Images in assistant messages show a loading spinner while they load and an "Image unavailable" fallback if they fail, instead of a blank space
- Isolated bottom sheet modals close and re-open without getting stuck

## 0.1.64 - 2026-04-28

### Added

- OpenCode now has a Full Access mode that auto-approves tool calls (by [@tmih06](https://github.com/tmih06))
- OpenCode supports executable slash commands (by [@tmih06](https://github.com/tmih06))

### Improved

- `@`-mention stays responsive on very large projects (by [@yuruiz](https://github.com/yuruiz))

### Fixed

- Workspaces still load when `zentlink.json` has a parse error

## 0.1.63 - 2026-04-28

### Added

- Project settings page with a built-in `zentlink.json` editor
- Cold start restores your last open workspace
- Tool call badges have a button to open the referenced file directly
- Open the current branch on GitHub from a workspace's open menu (by [@Myriad-Dreamin](https://github.com/Myriad-Dreamin))
- Enable or disable providers from Settings without editing config files
- Zentlink prompts you to configure a worktree setup script when one is missing
- Choose whether the daemon shuts down when you close the desktop app

### Improved

- Provider settings and model selection have been redesigned
- Voice mode transcription endpoint is configurable for OpenAI-compatible providers (by [@yuruiz](https://github.com/yuruiz))
- Adding a project no longer waits for GitHub PR status to load
- Startup splash screen is cleaner — just the logo with a subtle shimmer
- `zentlink.json` setup and teardown accept a single command string, not just an array
- Archiving a worktree is instant instead of waiting for the backend to confirm
- Agent timelines and git diff lists no longer jump around while loading or streaming

### Fixed

- `zentlink loop run` and `zentlink run` now respect the `--provider` and `--model` flags (by [@VincenzoRocchi](https://github.com/VincenzoRocchi))
- Pi provider shows up when only DeepSeek or other non-OpenAI/Anthropic/OpenRouter API keys are set
- Custom models from `additionalModels` and `profileModels` are honored when picking a default for new agents
- File preview line numbers stay on one line past line 99
- Cmd+Q on macOS quits the desktop app instead of leaving it running in the background
- Terminal sessions recover cleanly after rendering hiccups, including the initial resize for nvim
- Terminal protocol query responses no longer leak into the browser
- Assistant link color matches the theme again
- File links with line numbers (like `foo.ts:42`) open correctly from assistant messages
- Claude's Grep results show up in the search detail body
- Reopening a worktree lands under the right project
- Agents from disabled or unavailable providers stay visible in history
- New CLI agents now require a provider instead of failing silently
- Git diff headers no longer truncate
- Provider diagnostic modal scrolls on short screens
- Provider diagnostics show the real error and underlying child-process output instead of a generic message
- Archived workspaces no longer interfere with working-directory resolution
- Triple-click on a message no longer extends the selection into adjacent bubbles
- The packaged desktop app preserves your zsh prompt

## 0.1.62 - 2026-04-23

### Added

- Sidebar warning when your app and daemon versions drift apart, with a shortcut to settings

### Improved

- Workspaces appear in the sidebar immediately on startup instead of waiting for git registration

### Fixed

- Pull request status resolves correctly for PRs opened from forks
- Installing the zentlink CLI from the macOS desktop app now works in packaged builds
- Agents launched from the desktop app no longer inherit Electron-only environment variables

## 0.1.61 - 2026-04-23

### Added

- `additionalModels` option in provider config lets you add or relabel models without replacing the full list — entries merge with runtime-discovered models (ACP) or your static `models` list. See the [Providers docs](https://zentic.sh/docs/providers)
- New [Providers docs page](https://zentic.sh/docs/providers) covering first-class providers and every custom provider config pattern in one place

### Improved

- Pi loads your installed extensions on startup so their models show up in the model picker
- Resizing the explorer sidebar no longer rerenders the rest of the workspace
- Images in assistant messages (both file paths and inline data URLs) persist as local attachments and open in the file pane

## 0.1.60 - 2026-04-22

### Added

- Scripts and services per worktree — define named commands in `zentlink.json`, and long-running services get supervised with their own ports and nice proxy URLs like `http://web.my-app.localhost:6767`. See the [worktrees guide](https://zentic.sh/docs/worktrees)
- Launch scripts and services for a worktree directly from the workspace header
- New Setup tab in every workspace showing setup, teardown, and script progress live
- GitHub checks and PR reviews in the explorer sidebar, with a hover card for the full breakdown
- New worktree creation flow lets you pick a base branch or check out an existing GitHub pull request
- Attach GitHub issues and pull requests to an agent as part of its prompt context
- Pull request pane in the workspace sidebar
- Redesigned Settings screen with modular section navigation
- Per-host provider configuration — set providers, models, and credentials independently on each remote host
- Direct Pi integration replaces the ACP bridge, with faster streaming and fewer hiccups
- Beta release channel — opt in from Settings to receive beta desktop builds before they are promoted to stable
- New-workspace picker ranks branches by recency with fast search

### Improved

- Workspace and tab switching are dramatically faster on desktop and mobile — you can keep many workspaces open in parallel without lag
- Agent streams render more smoothly during heavy tool output
- App startup routes through a stable connection and lands on the right screen without flicker
- Provider refresh is reliable and no longer stalls on transient failures
- Git and GitHub state stay in sync with local changes like commits, branch switches, and pushes
- Composer attachments redesigned with a cleaner pill layout and an image lightbox
- In-app notifications route to whichever surface you're actually looking at
- Keyboard shortcuts keep working while Settings is open
- Escape reliably interrupts the active agent
- Checking out a pull request from a fork lands on an owner-prefixed branch so multiple forks don't collide
- `zentlink ls` defaults to active agents; pass `-a` to include archived
- GitHub branch and PR picker loads faster — queries are deferred until the picker opens

### Fixed

- Composer textarea shrinks back down after sending on web
- New workspace drafts clear after submit instead of sticking around
- Replacing a running agent cleans up the previous one without leaving it behind
- Agent notifications no longer get swallowed by a backgrounded focused client
- Removed workspace folders disappear from the workspace list again
- Codex keeps fast mode after you approve a plan (by [@therainisme](https://github.com/therainisme))
- Workspace tab focus is preserved across page refreshes
- Settings screen no longer pushes its header down with extra spacing
- Branch switcher title no longer overflows on narrow rows
- iOS image picker no longer leaves the screen unresponsive after cancelling
- Archiving a worktree recovers cleanly if a previous attempt was interrupted
- Images in agent messages with `~`-prefixed paths load instead of spinning forever
- Tool call blocks expand correctly on mobile while an agent is still streaming
- Timeline no longer stutters when catch-up and projected ranges overlap
- Codex no longer flashes idle when a replacement turn is in progress
- Branch state recovers correctly when a rebase is in progress
- Workspace hover card no longer clips near screen edges

## 0.1.59 - 2026-04-16

### Added

- Opus 4.7 in the Claude model picker, with a 1M-context variant
- Extra High reasoning effort for Opus 4.7, between High and Max

## 0.1.58 - 2026-04-16

### Added

- Markdown files render as formatted markdown in the file pane (by [@aaronflorey](https://github.com/aaronflorey))
- Cmd+L (Ctrl+L on Windows/Linux) focuses the agent message input
- Provider models refresh on a freshness TTL; Settings shows last-updated time and any fetch errors
- `disallowedTools` option in provider config to block specific tools from an agent

### Improved

- Windows: agents launch reliably from npm `.cmd` shims, paths with spaces, and JSON config args — fixes `spawn EINVAL` startup errors
- OpenCode permission prompts include the requesting tool's context (by [@aaronflorey](https://github.com/aaronflorey))
- OpenCode todo and compaction events render in the timeline (by [@aaronflorey](https://github.com/aaronflorey))
- OpenCode sessions archive cleanly when closed (by [@aaronflorey](https://github.com/aaronflorey))
- OpenCode slash commands recover from SSE timeouts (by [@aaronflorey](https://github.com/aaronflorey))
- Zentlink MCP tools work against archived agents, matching the CLI
- Native scrollbars match the active theme across all web views (by [@ethersh](https://github.com/ethersh))

### Fixed

- Code file previews can be selected and copied on iOS (by [@muzhi1991](https://github.com/muzhi1991))
- File preview no longer shows stale content when reopening the same file (by [@muzhi1991](https://github.com/muzhi1991))
- File explorer reinitialises when the client reconnects after a page refresh (by [@1996fanrui](https://github.com/1996fanrui))
- Generic ACP providers no longer receive duplicated command arguments (by [@edvardchen](https://github.com/edvardchen))
- Workspace headers no longer show a branch icon for non-git workspaces
- Branch switcher layout is stable on mobile
- Model names no longer truncate mid-word in the picker rows
- Messages appear in the correct order after reconnecting on mobile
- Clearing agent attention no longer throws on timeout

## 0.1.56 - 2026-04-14

### Fixed

- Projects with empty git repositories (no commits yet) no longer crash the app on startup
- A single problematic project can no longer prevent the rest of your workspaces from loading

## 0.1.55 - 2026-04-14

### Added

- Provider profiles — define custom providers in your Zentlink config that appear alongside built-ins. Override a built-in's binary, env, or models, or create entirely new providers. See the [configuration guide](https://github.com/debin-ge/zentlink/blob/main/docs/custom-providers.md)
- ACP agent support — add any ACP-compatible agent to Zentlink with `extends: "acp"` in your provider config. No code changes needed
- Choose provider and model when creating scheduled agents
- Max reasoning effort option for Opus 4.6 models
- Cmd+, (Ctrl+, on Windows/Linux) opens settings

### Improved

- Git operations are dramatically faster — workspace status, PR checks, and branch data all use a shared cached snapshot service instead of shelling out to git on every request. Running 20+ workspaces simultaneously is now smooth
- Windows support — the daemon and CLI run natively on Windows with proper shell quoting, executable resolution, and path handling
- iPad and tablet layouts work correctly across all screen sizes
- IME composition (Chinese, Japanese, Korean input) no longer submits prematurely when pressing Enter

### Fixed

- Creating a worktree no longer briefly flashes it as a standalone project before placing it under the correct repository
- Worktree creation spinner stays visible throughout the process instead of disappearing on mouse-out
- Workspace navigation updates correctly when switching between workspaces in the same project
- Desktop workspace header alignment and model selector no longer overflow on narrow windows
- Loading indicators are visible in light mode

## 0.1.54 - 2026-04-12

### Added

- Inline image previews in agent messages — screenshots and images generated by agents render directly in the conversation instead of showing as raw markdown links

### Improved

- Zentlink tools are no longer injected into agents by default — opt in from Settings when you need agent-to-agent orchestration
- Agent provider and mode are now resolved server-side, so CLI commands like `zentlink run` use consistent defaults without client-side lookups

### Fixed

- Shift+Enter now correctly inserts a newline in agent terminal input instead of submitting
- Windows: MCP configuration is no longer mangled when spawning Claude agents
- Branch ahead/behind count no longer errors for branches with no remote tracking branch

## 0.1.53 - 2026-04-12

### Added

- Agents get Zentlink tools automatically — every new agent gets access to terminals, schedules, worktrees, and other agents through MCP. Toggle it off in Settings under "Inject Zentlink tools"
- Git pull — pull remote changes directly from the workspace header. Promoted to the primary action when your branch is behind origin
- Child agent notifications — parent agents are automatically notified when a child agent finishes, errors, or needs permission approval
- Agent reload — `zentlink agent reload` restarts an agent's underlying process from the CLI
- Middle-click to close tabs on desktop
- Keyboard shortcut to cycle themes

### Improved

- Unavailable git actions now explain why in a toast instead of being silently greyed out
- Streaming markdown on mobile renders significantly faster
- Sidebar, branch switcher, and agent panel no longer re-render unnecessarily — noticeable on large workspaces
- Zentlink tool calls in agent timelines show the Zentlink logo and human-readable names
- Relay and pairing URLs are stripped from daemon logs

### Fixed

- Closed agent tabs no longer reappear after reconnecting
- Desktop notification badge counts match across all workspaces
- Host switcher status syncs correctly when switching between hosts

## 0.1.52 - 2026-04-10

### Added

- Theme selector — choose from six themes including Midnight, Claude, and Ghostty dark variants
- Branch switching — switch git branches directly from the workspace header, with automatic stash and restore for uncommitted changes
- Auto-download updates — desktop updates download silently in the background so they're ready to install when you are

### Fixed

- Layout now responds correctly when resizing the window or rotating a tablet — previously the app could get stuck in mobile layout on a large screen
- Terminal no longer causes massive memory spikes from snapshot thrashing during heavy output
- Typing in the terminal works reliably — special keys, Ctrl combos, and paste are handled natively by the terminal emulator
- Initializing agents no longer show a loading spinner as if they're running
- Reconnecting to a running agent now works even when session persistence is unavailable
- Error screens on desktop are now scrollable
- Model list refreshes in the background when you open the model selector
- Draft agent feature preferences (like thinking mode) are remembered across sessions

## 0.1.51 - 2026-04-09

### Added

- Image attachments for OpenCode — attach screenshots and images to OpenCode agent prompts
- WebStorm — added to the "Open in editor" list alongside Cursor, VS Code, and Zed
- Send behavior setting — choose whether pressing Enter while an agent is running interrupts immediately or queues your message

### Fixed

- Model selector no longer crashes on iPad
- Pairing now uses the correct hostname, fixing connection failures on some network setups
- OpenCode agents show the correct terminal state and refresh models reliably
- Follow-up messages to agents that just finished a turn now work correctly
- Commands now load properly for Pi agents
- Internal debug output no longer appears in Claude agent timelines
- QR scan screen cleaned up with simpler visuals

## 0.1.50 - 2026-04-07

### Added

- Context window meter — see how much of the context window your agent has used, with color thresholds at 70% and 90%. Works with Claude Code, Codex, and OpenCode
- Open in editor — jump from any workspace straight into Cursor, VS Code, Zed, or your file manager. Zentlink remembers your choice
- Side-by-side diffs — toggle between unified and split-column diff views, with a whitespace visibility option
- Spoken messages — when using voice mode, agent speech now appears as regular messages in the conversation instead of raw tool output
- Plan actions — plan cards now show the actions your agent supports (e.g. "Implement", "Deny") instead of generic accept/reject buttons
- Background git fetch — ahead/behind counts in the Changes pane stay up to date automatically

### Improved

- Workspaces load instantly on connect instead of waiting for a full sync
- File explorer and diff pane remember which folders are expanded when you switch tabs
- Closing a workspace tab is now instant
- Settings shows a Refresh button for providers and displays error details inline
- Reload agent moved away from the close button to prevent accidental taps

### Fixed

- Voice mode no longer drifts into false speech detection during long sessions
- Garbled overlapping text on plan cards
- Changes pane could show stale diffs when working with git worktrees
- Restarting an agent quickly could crash the session
- Copilot no longer pauses for permission prompts in autopilot mode
- Connection and pairing dialogs now display correctly on tablets
- Orchestration errors from agents are now surfaced instead of silently lost
- Diff stats no longer reset to zero when reconnecting

## 0.1.49 - 2026-04-07

### Fixed

- Models and providers now load reliably on first connect instead of requiring a manual refresh
- Model picker only shows models from the agent's own provider, not every provider on the server
- Model lists stay consistent regardless of which screen you open first

## 0.1.48 - 2026-04-05

### Added

- Provider diagnostics — tap a provider in Settings to see binary path, version, model count, and status at a glance. Helps troubleshoot why an agent type isn't available
- Provider snapshot system — daemon now pushes real-time provider availability and model lists to the app, replacing the old poll-based approach. Models and modes update live as providers come online or go offline
- Codex question handling — Codex agents can now ask the user questions mid-session (e.g. "which file?") and receive answers inline, matching the Claude Code question flow
- Reload tab action — right-click a workspace tab to reload its agent list without restarting the app

### Improved

- Model selector redesigned — grouped by provider with status badges, search, and better touch targets on mobile
- Enter key now submits question card answers and confirms dictation, matching the expected keyboard flow
- Removed noisy agent lifecycle toasts that fired on every state change

### Fixed

- Desktop app now resolves the user's full login shell environment at startup, fixing tools like `codex`, `node`, `bun`, and `direnv` not being found when Zentlink is launched from Finder or Dock. Terminals spawned by Zentlink now inherit the same PATH and environment variables as a normal terminal session. Approach adapted from VS Code's battle-tested shell environment resolution
- Input field on running agent screens now correctly receives keyboard focus
- Mobile model selector alignment and sizing

## 0.1.47 - 2026-04-05

### Fixed

- Voice TTS in Electron — sherpa now requests copied buffers and the voice MCP bridge sets `ELECTRON_RUN_AS_NODE`, preventing "external buffers not allowed" crashes
- QR pairing in desktop — CLI JSON output parsing now tolerates Node deprecation warnings in stdout
- STT segment race condition — segment ID and audio buffer are snapshotted before the async transcription call, so rapid commits no longer interleave
- Per-host "Add connection" button removed — it blocked multi-host setups by scoping new connections to a single server

## 0.1.46 - 2026-04-04

### Fixed

- Voice activation in packaged builds — Silero VAD model is now copied out of the Electron asar archive so native code can read it
- App version sent in probe client hello so the daemon's version gate no longer hides Pi/Copilot from reconnected sessions
- `worktreeRoot` schema made backward-compatible for old clients and daemons that don't send the field
- Punycode deprecation warning (DEP0040) suppressed in CLI and desktop daemon entrypoints

## 0.1.45 - 2026-04-04

### Added

- Pi (pi.dev) agent provider — connect Pi as a new agent type with thinking levels and tool call support
- Copilot agent provider re-enabled after ACP compatibility fixes
- `zentlink .` and `zentlink <path>` open the desktop app with the given project, similar to `code .`
- Provider-declared features system — providers can expose dynamic toggles and selects that the app renders automatically. First consumer: Codex fast mode
- Codex plan mode — start agents in plan-only mode with a dedicated plan card UI for reviewing proposed changes before execution
- OpenCode custom agents and slash commands — user-defined agents from opencode.json now appear in the mode picker, and slash commands accept optional arguments
- Desktop Integrations settings — install the Zentlink CLI and orchestration skills directly from the app without touching the terminal
- Daemon status dialog in desktop settings for quick health checks
- Auto-restart daemon on version mismatch — the desktop app detects when the running daemon is outdated and restarts it automatically
- Setup hint and zentic.sh link on the mobile welcome screen so new App Store users know what to do next

### Improved

- Desktop startup is faster — existing daemon connections are raced against bootstrap so the app is usable sooner
- Settings sections reordered for better grouping (integrations and daemon together)
- Sidebar projects and workspaces now persist across sessions, with a context menu to remove projects

### Fixed

- Sidebar crash when switching iOS theme (Unistyles/Reanimated interaction)
- Silero VAD crash caused by external buffer mode in CircularBuffer
- Bulk close now correctly archives stored agents instead of leaving orphans
- Pinned archived agents are no longer pruned when closing tabs
- OpenCode event stream starvation during slash command execution
- Duplicate workspaces when multiple git worktrees share the same root
- `gh` executable resolution for desktop users whose login shell sets a different PATH
- Agent creation timeout increased to 60s to handle slow first-launch scenarios
- Forward-compatible provider handling so older app clients don't break on new provider types
- Input event listener race condition in the web scrollbar hook
- Open-project screen content now vertically centered
- Website download page fetches the release version at runtime with asset validation, fixing stale links

## 0.1.44 - 2026-04-03

### Fixed

- Desktop app now stops the daemon cleanly before auto-update restarts
- Disabled claude-acp and copilot providers from the agent registry
- Keyboard focus scope resolution now checks multiple candidates for broader compatibility
- OpenCode interrupt now reaches correct terminal state parity with tool-call flows
- Shell injection, symlink escape, and pairing endpoint security hardening

## 0.1.43 - 2026-04-02

### Added

- Copilot agent support via ACP base provider — connect GitHub Copilot as a new agent type
- Searchable model favorites — quickly find and pin preferred models
- Slash command support for OpenCode agents

### Improved

- Refined model selector UX with better mobile sheet behavior
- Workspace status now uses amber alert styling for "needs input" state
- Themed scrollbar on message input for consistent styling

### Fixed

- Ctrl+C/V copy and paste now works correctly in the terminal on Windows and Linux
- Shell arguments with spaces are now properly quoted on Windows
- Claude models with 1M context support are now correctly reported

## 0.1.42 - 2026-04-01

### Fixed

- Fixed Claude Code failing to launch on Windows when installed to a path with spaces (e.g. `C:\Program Files\...`)

## 0.1.41 - 2026-04-01

### Fixed

- Fixed agent spawning on Windows — all providers (Claude, Codex, OpenCode) now use shell mode so npm shims and `.cmd` wrappers resolve correctly
- Fixed terminal creation on Windows defaulting to a Unix shell instead of `cmd.exe`
- Fixed path handling across the app to support Windows drive-letter paths (`C:\...`) and UNC paths (`\\...`)
- Fixed executable resolution on Windows to work with `nvm4w` and similar Node version managers
- Eliminated white flash on window resize in dark mode by setting the native window background color to match the theme
- Fixed titlebar drag region — replaced the fragile pointer-event approach with VS Code's proven static CSS `app-region: drag` pattern
- Fixed context menu for copy/paste across the desktop app
- Fixed shortcut rebinding UI to show held modifier keys and recognize additional keys (Tab, Delete, Home, End, Page Up/Down, Insert, F1–F12)
- Removed the 40-item cap on activity timeline output so long agent sessions display their full history

### Improved

- Improved light mode theming with dedicated workspace background, scrollbar handle colors, and lighter shadows
- Window controls overlay on Windows/Linux reduced from 48px to 29px height for a more compact titlebar

## 0.1.40 - 2026-04-01

### Added

- Workspace tabs can now be closed in batches

### Improved

- Provider model lists are now cached per server and provider, reducing redundant model lookups in the UI

### Fixed

- OpenCode reasoning content no longer appears duplicated as assistant text
- Daemon no longer crashes when a Codex binary is missing or fails to spawn
- Archive tab now correctly reconciles agent visibility after archiving
- File diff tracking in workspaces now works correctly on Linux
- iPad layout now renders correctly in desktop mode
- macOS auto-updater now correctly delivers both arm64 and x64 binaries — previously whichever architecture finished building last would overwrite the other's update manifest

## 0.1.39 - 2026-03-30

### Added

- **Terminal management from the CLI** — new `zentlink terminal` command group lets you list, create, and interact with workspace terminals without leaving your terminal
- **Material file icons in the explorer** — the file explorer tree now shows language-specific icons (TypeScript, JSON, Markdown, etc.) so you can spot files at a glance

### Fixed

- Fixed iOS sidebar scroll flicker caused by redundant overflow clipping
- Centralized window controls padding into a shared hook, eliminating layout inconsistencies across platforms

## 0.1.38 - 2026-03-30

### Fixed

- Fixed daemon startup race where the app could time out connecting on first launch because the PID file advertised a listen address before the server was ready
- Fixed daemon log rotation losing startup traces — trace-level WebSocket logs no longer include full message payloads

## 0.1.37 - 2026-03-29

### Added

- Custom window controls on Windows and Linux — the native titlebar is replaced with overlay controls that match the app's design
- Desktop file logging with electron-log for easier debugging of daemon and app issues

### Fixed

- Fixed broken PATH propagation and Claude binary resolution on Windows
- Dictation errors now show a visible toast instead of failing silently

## 0.1.36 - 2026-03-27

### Fixed

- Fixed Windows drive-letter path handling across the codebase
- Fixed stale Nix hash with automatic lockfile-change detection

### Added

- Added metrics collection and terminal performance tests

## 0.1.35 - 2026-03-26

### Improved

- Faster app startup by redirecting to the welcome screen immediately and showing host connection status inline
- Codex file deletions now display correctly as removed lines in diffs
- OpenCode questions are now surfaced in the permission UI

### Fixed

- Fixed queued prompt dispatch after idle transition
- Replaced bash-only `mapfile` with a portable `while-read` loop in the chat script

### Added

- Added support for Nix and NixOS installation

## 0.1.34 - 2026-03-25

### Added

- Added `zentlink archive` as a top-level alias for `zentlink agent archive`
- Added the `ZENTLINK_AGENT_ID` environment variable for Claude and Codex agents
- Added a redesigned command autocomplete with a detail card and dropdown styling
- Linked Android download surfaces to the Google Play Store

### Improved

- Autonomous turns now complete gracefully on interrupt instead of being canceled
- Thinking/model selection now always resolves to a real option instead of showing a generic Default choice
- Restored per-provider form preferences and removed the Auto model fallback
- Improved Codex activity logs with clearer tool-call summaries
- Reduced unnecessary re-renders in the agent panel and input area for smoother interaction
- Improved chat transcript readability

### Fixed

- Fixed `zentlink send --no-wait` not taking effect
- Fixed stale abort results contaminating replacement turns after an interrupt
- Fixed Claude interrupt handling and autonomous wake reliability
- Fixed nested Claude Code session detection and provider availability checks
- Fixed agent input focus scoping across panels
- Fixed terminal snapshot ordering when subscribing
- Fixed `chat read --since` to accept message IDs
- Fixed keyboard pane focus syncing with the active panel
- Fixed assistant text selection on web
- Fixed archived-agent notifications still appearing in chat rooms
- Fixed the attach-images button interaction in the message composer
- Pruned wrong-platform native binaries from Electron desktop builds

## 0.1.33 - 2026-03-23

### Fixed

- Fixed the desktop app failing to reopen after closing on macOS — the daemon and agent processes were registering with Launch Services as instances of the main app, blocking subsequent launches
- Fixed dictation not working in the packaged desktop app — the microphone entitlement was missing from the hardened runtime configuration
- Fixed leaked Claude Code child processes when agents were closed — the SDK query stream was not being properly shut down
- The notification test button now surfaces errors instead of failing silently

## 0.1.32 - 2026-03-23

### Added

- Fully rebindable keyboard shortcuts with chord support — all shortcuts are now declarative with proper Cmd (Mac) vs Ctrl (Windows/Linux) separation
- Migrated the desktop app from Tauri to Electron, with macOS notarization, code signing, and Linux Wayland support
- Added line numbers and word-wrap toggle to file previews
- Added an archived agent callout with an unarchive button so you can restore agents directly from the chat view
- Added workspace kind indicators in the sidebar (e.g. worktree vs standalone)
- Expanded diff syntax highlighting to cover more languages
- Added status bar tooltips for project and agent status

### Improved

- Redesigned the mobile tab switcher as a compact header row with quick access to new agents and terminals
- Streamlined workspace creation — worktrees are now created inline with a single action instead of a multi-step flow
- Agent history now streams from disk on reconnect, so you see past messages immediately instead of a blank screen
- Automatic cleanup of stale workspaces: deleted worktree directories and fully-archived workspaces are pruned automatically
- After archiving a workspace, the app now redirects to the next available workspace instead of leaving you on a dead screen
- Reopening an archived agent tab now keeps it open instead of collapsing back to archived state
- Reduced unnecessary re-renders across the workspace screen, sidebar, and agent list for smoother scrolling and interaction
- Agent list no longer refreshes in the background when the screen is unfocused, saving resources
- Desktop key repeat now works correctly on macOS
- Desktop notifications on macOS are more reliable
- Daemon startup no longer blocks on model downloads
- Better error messages from the daemon — RPC errors now include the actual underlying details

### Fixed

- Fixed user messages appearing as assistant output in the timeline when messages contained structured content blocks
- Fixed archived workspace routing so navigating to an archived session no longer breaks the app
- Fixed Linux AppImage failing to launch on Wayland-only desktops
- Fixed desktop window drag coordinates being applied when they shouldn't be

## 0.1.30 - 2026-03-19

### Added

- Added terminal tabs, split pane controls, and drop previews for workspace layouts
- Added a combined model selector and agent mode visuals across key UI surfaces
- Added Open Graph metadata improvements for richer website sharing previews

### Improved

- Improved workspace navigation with better active-workspace tracking and keyboard-driven pane interactions
- Improved terminal scrollbar behavior, pane focus handling, and status bar/message input spacing
- Improved project picker path display and general workspace UI polish

### Fixed

- Fixed agent startup reliability by tightening PATH resolution and surfacing missing provider binaries in status
- Fixed workspace route syncing, drag hit areas, and git diff panel header styling regressions
- Fixed website mobile horizontal scrolling and ensured the workspace audio module builds during EAS installs

## 0.1.28 - 2026-03-15

### Added

- Added OpenCode build and plan modes
- Added website landing pages for Claude Code, Codex, and OpenCode

### Improved

- Improved the git action menu for more reliable repository actions
- Improved the mobile settings screen, workspace header actions, and welcome screen presentation
- Updated the website hero copy and added a sponsor callout section

### Fixed

- Fixed assistant file links so they open the correct workspace files from chat

## 0.1.27 - 2026-03-13

### Added

- Added voice runtime with new audio engine architecture for voice interactions
- Added Grep tool support in Claude tool-call mapping
- Added ability to open workspace files directly from agent chat messages
- Added desktop notifications via a custom native bridge

### Improved

- Improved image picker, markdown rendering, and UI interactions
- Improved shell environment detection using shell-env

### Fixed

- Fixed platform-specific markdown link rendering
- Fixed Linux AppImage CLI resource paths
- Fixed Codex replacement stream being killed by stale turn notifications

## 0.1.26 - 2026-03-12

### Added

- Added single-instance desktop behavior, Android APK download access, and refreshed splash screen styling
- Added bundled Codex and OpenCode binaries in the server so setup no longer depends on global installs
- Added Windows support with improved cross-platform shell execution

### Improved

- Improved desktop runtime behavior on Windows by suppressing console windows and defaulting app data to `~/.zentlink`
- Added a Discord link to the website navigation

### Fixed

- Fixed desktop Claude agent startup from the managed runtime and rotated logs correctly on restart
- Fixed the home route to hide browser chrome when appropriate
- Fixed Expo Metro compatibility by updating the `exclusionList` import
- Fixed noisy shell output interfering with executable lookup
- Fixed Windows resource-path handling by stripping the extended-length path prefix

## 0.1.25 - 2026-03-11

### Fixed

- Fixed desktop app failing to start the built-in daemon on fresh macOS installs. The DMG was not notarized and code-signing stripped entitlements from the bundled Node runtime, causing Gatekeeper to block execution
- Fixed Linux AppImage build by restoring the AppImage bundle format and stripping CUDA dependencies from onnxruntime

## 0.1.24 - 2026-03-10

### Improved

- Improved command center keyboard navigation and new tab shortcut
- Simplified desktop release pipeline for faster and more reliable builds

## 0.1.21 - 2026-03-10

### Improved

- Improved desktop release reliability by fixing the Windows managed-runtime build path during GitHub Actions releases

### Fixed

- Fixed a desktop release CI failure caused by a Unix-only server build script on Windows runners
- Fixed server CI to build the relay dependency before running tests, restoring relay E2EE test coverage on clean runners
- Fixed a Claude redesign test that depended on the local Claude CLI being installed

## 0.1.20 - 2026-03-10

### Added

- Added workspace sidebar git actions with quick diff stats and archive controls
- Added refreshed website downloads and homepage presentation for desktop installs

### Improved

- Desktop release packaging now rebuilds and validates the bundled managed runtime during CI, improving installer reliability for macOS users
- Improved desktop and web stream rendering, settings polish, and React 19.1.4 compatibility

### Fixed

- Fixed Claude interrupt/restart regressions and strengthened managed-daemon smoke coverage for desktop releases

## 0.1.19 - 2026-03-09

### Added

- Added a draft GitHub release flow so maintainers can upload and review desktop and Android release assets before publishing the final release

## 0.1.18 - 2026-03-06

### Added

- Added a desktop `Mod+W` shortcut to close the current tab

### Improved

- New and newly selected terminals now take focus automatically so you can type immediately
- Kept newly created workspaces and projects in a more stable order in the sidebar
- Improved project naming for GitHub remotes and expanded project icon discovery to Phoenix `priv/static` assets
- Updated the website desktop download link to use the universal macOS DMG

### Fixed

- Restored automatic agent metadata generation for Claude runs

## 0.1.17 - 2026-03-06

### Added

- New workspace-first navigation model with workspace tabs, file tabs, and sortable tab groups
- Keyboard shortcuts for workspace and tab navigation, with shortcut badges in the sidebar
- Workspace-level archive actions with improved worktree archiving flow and context menu support
- In-chat task notifications rendered as synthetic tool-call events for clearer status tracking

### Improved

- Desktop builds now ship as a universal macOS binary (Apple Silicon + Intel)
- More reliable workspace routing and tab identity handling across refreshes and deep links
- Better sidebar drag-and-drop behavior with explicit drag handles and nested list interactions
- Smoother terminal/file rendering and WebGL-backed terminal performance improvements
- Stronger provider error surfacing and updated Claude model/runtime handling

### Fixed

- Fixed orphan workspace runs caused by non-canonical tab routes
- Fixed mobile terminal tab remount/routing restore issues
- Fixed agent metadata title/branch update reliability
- Fixed stream/timeline ordering and cursor synchronization issues in the app
- Fixed reversed edge-wheel scroll behavior in chat/tool stream views

## 0.1.16 - 2026-02-22

### Added

- Update the Zentlink desktop app and local daemon directly from Settings
- Microphone and notification permission controls in Settings
- Thinking/reasoning mode — agents can use extended thinking when the provider supports it
- Autonomous run mode — let agents keep working without manual approval at each step
- `zentlink wait` now shows a snapshot of recent agent activity while you wait

### Improved

- Smoother streaming with less UI flicker and scroll jumping during long agent runs
- Faster agent sidebar list rendering
- Archiving an agent now stops it first instead of archiving a half-running session
- Agent titles no longer reset when refreshing
- More reliable relay connections

### Fixed

- Fixed Claude background tasks desyncing the chat
- Fixed duplicate user messages appearing in the timeline
- Fixed a startup crash caused by an OpenCode SDK update
- Fixed spurious "needs attention" notifications from background agent activity

## 0.1.15 - 2026-02-19

### Added

- Added a public changelog page on the website so users can browse release notes

### Improved

- Redesigned the website get-started experience into a clearer two-step flow
- Simplified website GitHub navigation and changelog headings
- Improved app draft/new-agent UX with clearer working directory placeholder and empty-state messaging
- Enabled drag interactions in previously unhandled areas on the desktop draft screen
- Hid empty filter groups in the left sidebar

### Fixed

- Fixed archived-agent navigation by redirecting archived agent routes to draft
- Fixed duplicate `/rewind` user-message behavior

## 0.1.14 - 2026-02-19

### Added

- Added Claude `/rewind` command support
- Added slash command access in the draft agent composer
- Added `@` workspace file autocomplete in chat prompts
- Added support for pasting images directly into prompt attachments
- Added optimistic image previews for pending user message attachments
- Added shared desktop/web overlay scroll handles, including file preview panes

### Improved

- Improved worktree flow after shipping, including better merged PR detection
- Improved draft workflow by enabling the explorer sidebar immediately after CWD selection
- Improved new worktree-agent defaults by prefilling CWD to the main repository
- Improved desktop command autocomplete behavior to match combobox interactions
- Improved git sync UX by simplifying sync labels and only showing Sync when a branch diverges from origin
- Improved desktop settings and permissions UX on desktop
- Improved scrollbar visibility, drag interactions, tracking, and animation timing on web/desktop

### Fixed

- Fixed worktree archive/setup lifecycle issues, including terminal cleanup and archive timing
- Fixed worktree path collisions by hashing CWD for collision-safe worktree roots
- Fixed terminal sizing when switching back to an agent session
- Fixed accidental terminal closure risk by adding confirmation for running shell commands
- Fixed archive loading-state consistency across the sidebar and agent screen
- Fixed autocomplete popover stability and workspace suggestion ranking
- Fixed dictation timeouts caused by dangling non-final segments
- Fixed server lock ownership when spawned as a child process by using parent PID ownership
- Fixed hidden directory leakage in server CWD suggestions
- Fixed agent attention notification payload consistency across providers
- Fixed daemon version badge visibility in settings when daemon version data is unavailable

## 0.1.9 - 2026-02-17

### Improved

- Unified structured-output generation through a single shared schema-validation and retry pipeline
- Reused provider availability checks for structured generation fallback selection
- Added structured generation waterfall ordering for internal metadata and git text generation: Claude Haiku, then Codex, then OpenCode

### Fixed

- Fixed CLI `run --output-schema` to use the shared structured-output path instead of ad-hoc JSON parsing
- Fixed `run --output-schema` failures where providers returned empty `lastMessage` by recovering from timeline assistant output
- Fixed internal commit message, pull request text, and agent metadata generation to follow one consistent structured pipeline

## 0.1.8 - 2026-02-17

### Added

- Added a cross-platform confirm dialog flow for daemon restarts

### Improved

- Simplified local speech bootstrap and daemon startup locking behavior
- Updated website hero copy to emphasize local execution

### Fixed

- Fixed stuck "send while running" recovery across app and server session handling
- Fixed Claude session identity preservation when reloading existing agents
- Fixed combobox option behavior and related interactions
- Fixed desktop file-drop listener cleanup to avoid uncaught unlisten errors
- Fixed web tool-detail wheel event routing at scroll edges

## 0.1.7 - 2026-02-16

### Added

- Improved agent workspace flows with better directory suggestions
- Added iOS TestFlight and Android app access request forms on the website

### Improved

- Unified daemon startup behavior between dev and CLI paths for more predictable local runs
- Improved website app download and update guidance

### Fixed

- Prevented an initial desktop combobox `0,0` position flash
- Fixed CLI version output issues
- Hardened server runtime loading for local speech dependencies

## 0.1.6 - 2026-02-16

### Notes

- No major visible product changes in this patch release

## 0.1.5 - 2026-02-16

### Added

- Added terminal reattach support and better worktree terminal handling
- Added global keyboard shortcut help in the app
- Added sidebar host filtering and improved agent workflow controls

### Improved

- Improved worktree setup visibility by streaming setup progress
- Improved terminal streaming reliability and lifecycle handling
- Preserved explorer tab state so context survives navigation better

## 0.1.4 - 2026-02-14

### Added

- Added voice capability status reporting in the client
- Added background local speech model downloads with runtime gating
- Added adaptive dictation finish timing based on server-provided budgets
- Added relay reconnect behavior with grace periods and branch suggestions

### Improved

- Improved connection selection and agent hydration reliability
- Improved timeline loading with cursor-based fetch behavior
- Improved first-run experience by bootstrapping a default localhost connection
- Improved inline code rendering by auto-linkifying URLs

### Fixed

- Fixed Linux checkout diff watch behavior to avoid recursive watches
- Fixed stale relay client timer behavior
- Fixed unnecessary git diff header auto-scroll on collapse

## 0.1.3 - 2026-02-12

### Added

- Added CLI onboarding command
- Added CLI `--output-schema` support for structured agent output
- Added CLI agent metadata update support for names and labels
- Added provider availability detection with normalization of legacy default model IDs

### Improved

- Improved file explorer refresh feedback and unresolved checkout fallback handling
- Added better voice interrupt handling with a speech-start grace period
- Improved CLI defaults to list all non-archived agents by default
- Improved website UX with clearer install CTA and privacy policy access

### Fixed

- Fixed dev runner entry issues and sherpa TTS initialization behavior

## 0.1.2 - 2026-02-11

### Notes

- No major visible product changes in this patch release

## 0.1.1 - 2026-02-11

### Added

- Initial `0.1.x` release line
