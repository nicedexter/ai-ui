import fs from 'fs'
import path from 'path'
import { MCP_CONFIG } from '../config/mcp.js'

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
  type: "function" as const,
  strict: false,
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
  needsApproval: async (_runContext: unknown) => false,
  isEnabled: async (_runContext: unknown) => true,
};

export const contentSummaryTool = {
  name: 'content_summary',
  description: 'List and summarize files under the content root for widget preview',
  parameters: {
    type: "object",
    properties: {
      topN: {
        type: "integer",
        description: "Number of largest files to include in the detailed list (default 5)",
        default: 5,
      },
    },
    required: [],
    additionalProperties: false,
  } as const,
  type: "function" as const,
  strict: false,
  async invoke(_runContext: unknown, input: string) {
    try {
      const args = JSON.parse(input) as { topN?: number };
      const topN = args.topN ?? 5;
      const root = MCP_CONFIG.contentRoot;
      const files: { path: string; size: number; ext: string }[] = [];
      async function walk(dir: string) {
        const entries = await fs.promises.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            await walk(fullPath);
          } else if (entry.isFile()) {
            const stat = await fs.promises.stat(fullPath);
            files.push({
              path: fullPath,
              size: stat.size,
              ext: path.extname(entry.name).toLowerCase() || 'none',
            });
          }
        }
      }
      await walk(root);
      const totalFiles = files.length;
      const totalSize = files.reduce((sum, f) => sum + f.size, 0);
      const byExt: Record<string, number> = {};
      for (const f of files) {
        byExt[f.ext] = (byExt[f.ext] || 0) + 1;
      }
      const largest = files
        .sort((a, b) => b.size - a.size)
        .slice(0, topN)
        .map(f => ({ path: f.path.replace(root, ''), size: f.size }));
      return {
        success: true,
        summary: { totalFiles, totalSize, byExtension: byExt, topLargest: largest },
      };
    } catch (error) {
      console.error('content_summary tool error:', error);
      const errMsg = error instanceof Error ? error.message : String(error);
      return { success: false, error: errMsg };
    }
  },
  needsApproval: async () => false,
  isEnabled: async () => true,
};

export const listWidgetsTool = {
  name: 'list_widgets',
  description: 'List available widget templates from the library. Use this when the user asks "show me widgets", "what widgets are available", or wants to browse the catalog.',
  parameters: {
    type: "object",
    properties: {
      category: {
        type: "string",
        description: "Optional category filter (charts, metrics, tables, forms, tools, galleries)",
      },
    },
    required: [],
    additionalProperties: false,
  } as const,
  type: "function" as const,
  strict: false,
  async invoke(_runContext: unknown, input: string) {
    try {
      const args = JSON.parse(input) as { category?: string };
      const widgetsDir = path.join(MCP_CONFIG.persistenceRoot, 'existing_material');
      const entries = await fs.promises.readdir(widgetsDir);
      const widgetFiles = entries.filter(f => f.endsWith('.widget') || f.endsWith('.json'));

      const widgets = [];
      for (const filename of widgetFiles) {
        const content = await fs.promises.readFile(path.join(widgetsDir, filename), 'utf-8');
        try {
          const parsed = JSON.parse(content);
          const name = parsed.name || filename.replace(/\.(widget|json)$/, '');
          const lower = name.toLowerCase();
          let category = parsed.category || 'tools';
          if (!parsed.category) {
            if (lower.includes('chart') || lower.includes('data') || lower.includes('snapshot')) category = 'charts';
            else if (lower.includes('folder') || lower.includes('overview')) category = 'tools';
            else if (lower.includes('email') || lower.includes('form')) category = 'forms';
            else if (lower.includes('metric') || lower.includes('kpi')) category = 'metrics';
          }

          if (args.category && category !== args.category) continue;

          widgets.push({ name, category, filename, hasPreview: !!parsed.outputJsonPreview });
        } catch {
          // skip invalid files
        }
      }

      return {
        success: true,
        widgets,
        total: widgets.length,
        hint: 'Tell the user they can find these widgets in the Widget Library panel, or they can ask you to create a custom one.',
      };
    } catch (error) {
      console.error('list_widgets tool error:', error);
      return { success: false, error: error instanceof Error ? error.message : String(error) };
    }
  },
  needsApproval: async () => false,
  isEnabled: async () => true,
};

export const filesystemScanTool = {
  name: 'filesystem_scan',
  description: 'Scan the configured data directory and return structured metadata for the AI Data Observatory.',
  parameters: {
    type: "object",
    properties: {
      rootPath: { type: "string", description: "Optional path to scan. Defaults to the configured content root." },
      maxDepth: { type: "integer", description: "Maximum directory depth to scan (default 5)", default: 5 },
    },
    required: [],
    additionalProperties: false,
  } as const,
  type: "function" as const,
  strict: false,
  async invoke(_runContext: unknown, input: string) {
    try {
      const args = JSON.parse(input) as { rootPath?: string; maxDepth?: number };
      const root = args.rootPath || MCP_CONFIG.contentRoot;
      const maxDepth = args.maxDepth ?? 5;

      interface FileEntry {
        path: string; relativePath: string; size: number; ext: string; modified: Date; folder: string
      }

      const files: FileEntry[] = [];
      const folders = new Set<string>();

      async function walk(dir: string, depth: number) {
        if (depth > maxDepth) return;
        try {
          const entries = await fs.promises.readdir(dir, { withFileTypes: true });
          for (const entry of entries) {
            if (entry.name.startsWith('.')) continue;
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
              folders.add(path.relative(root, fullPath));
              await walk(fullPath, depth + 1);
            } else if (entry.isFile()) {
              try {
                const stat = await fs.promises.stat(fullPath);
                files.push({
                  path: fullPath,
                  relativePath: path.relative(root, fullPath),
                  size: stat.size,
                  ext: path.extname(entry.name).toLowerCase() || '(none)',
                  modified: stat.mtime,
                  folder: path.relative(root, dir) || '/',
                });
              } catch { /* skip */ }
            }
          }
        } catch { /* skip */ }
      }

      await walk(root, 0);

      const totalSize = files.reduce((s, f) => s + f.size, 0);
      const totalFiles = files.length;
      const totalFolders = folders.size;

      const byExtension: Record<string, { count: number; size: number }> = {};
      for (const f of files) {
        if (!byExtension[f.ext]) byExtension[f.ext] = { count: 0, size: 0 };
        byExtension[f.ext].count++;
        byExtension[f.ext].size += f.size;
      }
      const typeDistribution = Object.entries(byExtension)
        .sort((a, b) => b[1].size - a[1].size).slice(0, 15)
        .map(([ext, data]) => ({ extension: ext, count: data.count, size: data.size }));

      const folderStats: Record<string, { count: number; size: number }> = {};
      for (const f of files) {
        const topFolder = f.folder.split(path.sep)[0] || '/';
        if (!folderStats[topFolder]) folderStats[topFolder] = { count: 0, size: 0 };
        folderStats[topFolder].count++;
        folderStats[topFolder].size += f.size;
      }
      const folderBreakdown = Object.entries(folderStats)
        .sort((a, b) => b[1].size - a[1].size).slice(0, 20)
        .map(([name, data]) => ({ folder: name, files: data.count, size: data.size }));

      const recentFiles = [...files].sort((a, b) => b.modified.getTime() - a.modified.getTime()).slice(0, 20)
        .map(f => ({ path: f.relativePath, size: f.size, modified: f.modified.toISOString(), type: f.ext }));

      const largestFiles = [...files].sort((a, b) => b.size - a.size).slice(0, 20)
        .map(f => ({ path: f.relativePath, size: f.size, type: f.ext }));

      const monthlyGrowth: Record<string, { count: number; size: number }> = {};
      for (const f of files) {
        const month = f.modified.toISOString().slice(0, 7);
        if (!monthlyGrowth[month]) monthlyGrowth[month] = { count: 0, size: 0 };
        monthlyGrowth[month].count++;
        monthlyGrowth[month].size += f.size;
      }
      const growthTimeline = Object.entries(monthlyGrowth)
        .sort(([a], [b]) => a.localeCompare(b)).slice(-12)
        .map(([month, data]) => ({ month, files: data.count, sizeBytes: data.size }));

      const mediaExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.mp4', '.webm']);
      const mediaFiles = files.filter(f => mediaExtensions.has(f.ext))
        .sort((a, b) => b.modified.getTime() - a.modified.getTime()).slice(0, 12)
        .map(f => ({ path: f.relativePath, type: f.ext, size: f.size }));

      function formatBytes(bytes: number): string {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
        return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} TB`;
      }

      return {
        success: true,
        scan: {
          root, scannedAt: new Date().toISOString(),
          summary: { totalFiles, totalFolders, totalSize, totalSizeFormatted: formatBytes(totalSize) },
          typeDistribution, folderBreakdown, recentFiles, largestFiles, growthTimeline, mediaFiles,
        },
      };
    } catch (error) {
      console.error('filesystem_scan tool error:', error);
      return { success: false, error: error instanceof Error ? error.message : String(error) };
    }
  },
  needsApproval: async () => false,
  isEnabled: async () => true,
};
