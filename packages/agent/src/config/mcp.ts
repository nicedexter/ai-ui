export const MCP_CONFIG = {
  desktopCommander: {
    command: 'npx',
    args: ['-y', 'desktop-commander'],
  },
  contentRoot: process.env.CONTENT_ROOT || '/Users/guspuhle/workdir/ai-ui/knowledge-hub/workspaces/manuel/content',
  persistenceRoot: process.env.PERSISTENCE_ROOT || '/Users/guspuhle/workdir/ai-ui/knowledge-hub/workspaces/manuel',
}
