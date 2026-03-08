# FS.18.INFRA: Monorepo Separation

**Parent:** Generative Page Builder
**Component:** INFRA
**Estimate:** L
**Status:** Done

## Summary

Split the single Next.js application into a pnpm monorepo with three workspace packages: `@ai-ui/web` (frontend), `@ai-ui/agent` (backend), and `@ai-ui/shared` (types and constants). This separates concerns, enables independent scaling and deployment of frontend and backend, and removes LLM/filesystem dependencies from the browser bundle.

## Motivation

- The single `app/` directory mixed React components, Zustand stores, API route handlers, LLM agent orchestration, and filesystem tools in one Next.js process.
- Backend-only dependencies (`@openai/agents`, `openai`, `fs`, `path`) bloated the frontend.
- Independent `dev:web` and `dev:agent` scripts allow faster iteration on either side.
- Hono replaces Next.js API routes for the backend — lighter, faster startup, and no Next.js overhead for server-only code.

## Architecture

```
ai-ui/
  package.json              # root — workspace scripts
  pnpm-workspace.yaml       # packages: ["packages/*"]
  tsconfig.base.json        # shared TS compiler options
  packages/
    shared/                 # @ai-ui/shared — types, constants, interfaces
    web/                    # @ai-ui/web — Next.js 16 frontend (port 3000)
    agent/                  # @ai-ui/agent — Hono backend server (port 3001)
```

### Communication

- In development: Next.js `rewrites` in `next.config.ts` proxies `/api/*` to `http://localhost:3001/api/*`.
- Frontend code (`fetch("/api/...")`) requires **zero changes** — the proxy is transparent.
- In production: deploy behind same domain or configure CORS.

### Root Scripts

| Script | Command |
|--------|---------|
| `dev` | `pnpm --parallel -r dev` |
| `dev:web` | `pnpm --filter @ai-ui/web dev` |
| `dev:agent` | `pnpm --filter @ai-ui/agent dev` |
| `build` | `pnpm -r build` |

## Package Details

### `@ai-ui/shared`

Exports all shared TypeScript interfaces and constants consumed by both web and agent:

- `GridPosition`, `ChatKitNode`, `Widget`, `Tab`, `Dashboard`
- `ChatMessage`, `ChatHistory`, `UserIdentity`, `AgentContext`, `UndoAction`
- Grid constants: `GRID_COLS`, `DEFAULT_WIDGET_SIZE`, `MIN_WIDGET_SIZE`, `MAX_WIDGET_SIZE`, `ROW_HEIGHT`

### `@ai-ui/agent`

Hono server (`tsx watch src/server.ts`) exposing all API endpoints:

| Route | Method | Migrated from |
|-------|--------|---------------|
| `/api/agent` | POST | `app/api/agent/route.ts` |
| `/api/observatory` | POST | `app/api/observatory/route.ts` |
| `/api/onboarding` | POST | `app/api/onboarding/route.ts` |
| `/api/widgets` | GET | `app/api/widgets/route.ts` |
| `/api/persistence` | GET/POST | `app/api/persistence/route.ts` |
| `/api/content/summary` | POST | `app/api/content/summary/route.ts` |
| `/api/chatkit/session` | POST | `app/api/chatkit/session/route.ts` |

Dependencies: `hono`, `@hono/node-server`, `@openai/agents`, `openai`, `@ai-ui/shared`

Internal modules:
- `src/lib/tools.ts` — saveDashboard, contentSummary, listWidgets, filesystemScan tools
- `src/lib/observatory-widgets.ts` — deterministic observatory widget builders
- `src/lib/onboarding-widgets.ts` — deterministic onboarding widget builders
- `src/config/mcp.ts` — filesystem paths configuration

### `@ai-ui/web`

Next.js 16 frontend — all components, stores, pages. No API routes.

- `src/lib/types.ts` re-exports from `@ai-ui/shared` (so all `@/lib/types` imports work unchanged)
- Removed deps: `@openai/agents`, `openai`
- Added dep: `@ai-ui/shared` (workspace link)
- `next.config.ts` proxies `/api/*` to the agent server

## Acceptance Criteria

- [x] `pnpm dev` starts both web (3000) and agent (3001) in parallel
- [x] `pnpm dev:web` and `pnpm dev:agent` work independently
- [x] All 7 API routes respond correctly through the proxy
- [x] Frontend has zero backend dependencies (`@openai/agents`, `openai` not in web's package.json)
- [x] Both packages type-check cleanly (`tsc --noEmit`)
- [x] Shared types are the single source of truth — no duplication
- [x] No frontend component code was modified (proxy handles API routing transparently)

## Migration Checklist

### Files created

| File | Package |
|------|---------|
| `pnpm-workspace.yaml` | root |
| `package.json` | root |
| `tsconfig.base.json` | root |
| `packages/shared/src/types.ts` | shared |
| `packages/shared/src/index.ts` | shared |
| `packages/agent/src/server.ts` | agent |
| `packages/agent/src/routes/*.ts` (7 files) | agent |
| `packages/agent/src/lib/tools.ts` | agent |
| `packages/agent/src/lib/observatory-widgets.ts` | agent |
| `packages/agent/src/lib/onboarding-widgets.ts` | agent |
| `packages/agent/src/config/mcp.ts` | agent |

### Files deleted (from web)

| File | Reason |
|------|--------|
| `src/app/api/` (entire directory) | Moved to agent |
| `src/lib/tools.ts` | Moved to agent |
| `src/lib/observatory-widgets.ts` | Moved to agent |
| `src/lib/onboarding-widgets.ts` | Moved to agent |
| `src/config/mcp.ts` | Moved to agent |

### Files modified (in web)

| File | Change |
|------|--------|
| `package.json` | Renamed to `@ai-ui/web`, removed backend deps, added `@ai-ui/shared` |
| `next.config.ts` | Added `/api/*` rewrite to agent server |
| `src/lib/types.ts` | Replaced with re-export from `@ai-ui/shared` |

## Dependencies

- FS.1 (project scaffold — this replaces it as the new foundation)
- FS.4 (backend agent — migrated to `@ai-ui/agent`)

## Out of Scope

- Docker / containerized deployment
- CI/CD pipeline updates
- Environment variable management (.env files)
- Production CORS configuration
