import fs from 'fs'
import path from 'path'
import { MCP_CONFIG } from '@/config/mcp'

/**
 * Custom tool for the backend agent to persist the dashboard state.
 * Writes the provided dashboard object to `${persistenceRoot}/dashboard.json`.
 */
export const saveDashboardTool = {
  name: 'save_dashboard',
  description: 'Save the current dashboard state to dashboard.json',
  parameters: {
    type: "object",
    properties: {
      dashboard: {
        type: "object",
        description: "Dashboard state matching the Dashboard interface",
      },
    },
    required: ["dashboard"],
    additionalProperties: true,
  } as const,
  // Agent SDK expects a function tool shape
  type: "function" as const,
  strict: false,
  // The SDK calls invoke with (runContext, input)
  async invoke(_runContext: unknown, input: string) {
    try {
      const args = JSON.parse(input) as { dashboard: unknown };
      const filePath = path.join(MCP_CONFIG.persistenceRoot, 'dashboard.json');
      const data = JSON.stringify(args.dashboard, null, 2);
      await fs.promises.writeFile(filePath, data, 'utf-8');
      return { success: true, message: `Dashboard saved to ${filePath}` };
    } catch (error) {
      console.error('save_dashboard tool error:', error);
      const errMsg = error instanceof Error ? error.message : String(error);
      return { success: false, error: errMsg };
    }
  },
  // Required properties for FunctionTool
  needsApproval: async (_runContext: unknown) => false,
  isEnabled: async (_runContext: unknown) => true,
};
