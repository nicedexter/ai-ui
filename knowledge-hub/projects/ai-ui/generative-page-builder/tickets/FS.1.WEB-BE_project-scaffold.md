# FS.1.WEB-BE: Project Scaffold

**Parent:** Generative Page Builder
**Component:** WEB + BE
**Estimate:** M

## Summary

Bootstrap the Next.js 15 application with all dependencies, folder structure, Zustand stores, TypeScript types, and base layout. This is the foundation every other ticket builds on.

## Functional Spec Reference

- Design: `designs/architecture_design.md` — Section 2 (Tech Stack), Section 3 (Project Structure), Section 4 (State Management)

## Acceptance Criteria

- [ ] Next.js 15 app (App Router) created with pnpm, TypeScript strict mode
- [ ] Dependencies installed: react-grid-layout, dnd-kit, zustand, tailwindcss, @openai/agents
- [ ] Folder structure matches design doc (app/, components/, stores/, lib/, config/)
- [ ] Zustand stores created with interfaces: `dashboard-store.ts`, `ui-store.ts`, `chat-store.ts`
- [ ] TypeScript types defined in `lib/types.ts`: Dashboard, Tab, Widget, GridPosition, ChatMessage
- [ ] Base `layout.tsx` with header placeholder and main content area
- [ ] Base `page.tsx` renders empty dashboard shell
- [ ] Tailwind configured and working
- [ ] App runs with `pnpm dev`

## Technical Notes

- Use `create-next-app` with App Router and TypeScript
- Zustand stores should have the interfaces from the design doc but can start with stub implementations
- No real functionality yet — just the wiring

## Dependencies

- None (first ticket)

## Out of Scope

- Actual grid rendering, chat, agent — those are separate tickets
