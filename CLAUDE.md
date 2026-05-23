# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server (Vite)
npm run build      # tsc -b && vite build
npm run lint       # eslint
npx tsc --noEmit   # type-check only (no output files)
```

No test suite is configured.

## Architecture

**Feature-based SPA** — React 19 + TypeScript + Vite + Tailwind CSS v4 + Shadcn UI. All data is persisted in `localStorage` (no backend).

### Provider tree (`src/App.tsx`)

```
ThemeProvider → SidebarProvider → MonthProvider → RouterProvider
```

- **ThemeProvider** (`src/shared/context/ThemeContext.tsx`) — manages dark/light/system theme, persists to `localStorage` under `lufinance:theme`, applies `.dark` class to `<html>`
- **SidebarProvider** (`src/shared/context/SidebarContext.tsx`) — tracks collapsed state, persists to `lufinance:sidebar-collapsed`
- **MonthProvider** (`src/shared/context/MonthContext.tsx`) — selected month/year used as a filter across all features

### Feature structure (`src/features/<name>/`)

Every feature follows this internal layout and must be self-contained:

```
types/        → TypeScript interfaces (feature.type.ts)
schemas/      → Zod schemas — two per feature: form schema (input types) and storage schema
services/     → localStorage read/write via storageService; no React inside
hooks/        → useState initialised from the service, exposes actions; no storage access
components/   → consume hooks only; never access storage directly
```

**Creation order when adding a feature:** types → schemas → services → hooks → components → page.

### Storage layer (`src/shared/storage/storage.service.ts`)

Generic `get<T>(key, zodSchema, fallback)` / `set` / `remove`. All `STORAGE_KEYS` are centralised there. New features must add their key to `STORAGE_KEYS` and define a storage Zod schema separate from the form schema.

### Routing (`src/router/index.tsx`)

Four routes: `/` (Dashboard), `/salary`, `/reserves`, `/expenses`. Pages in `src/pages/` are thin — they only compose feature components and pass `useMonth()` values down.

### Dashboard data flow

`useDashboard(month, year)` in `src/features/dashboard/hooks/useDashboard.ts` composes `useSalary`, `useReserves`, and `useExpenses` to compute derived budget metrics. It is the only hook that crosses feature boundaries.

**Budget formula:**
```
availableBalance = salary + totalReservesIncluded - totalExpenses
```
Reserves are included in the calculation only when `reserve.includeInBudget === true`.

### Styling

- Tailwind CSS v4 — no `tailwind.config.js`; theme tokens are CSS variables defined in `src/index.css` under `@theme inline` and `.dark`
- Shadcn components live in `src/components/ui/` and use the consolidated `radix-ui` package (not individual `@radix-ui/*`)
- SVG assets imported as React components via `vite-plugin-svgr` with the `?react` suffix

### Naming conventions

| Artifact | Convention |
|---|---|
| Components | `PascalCase` |
| Hooks | `useCamelCase` |
| Services | `camelCase.service.ts` |
| Types file | `feature.type.ts` |
| Schema file | `feature.schema.ts` |
| Constants | `UPPER_SNAKE_CASE` |

### Key rules

- Never use `any`
- `noUnusedLocals` and `noUnusedParameters` are enforced by the TypeScript config
- Components do not access `localStorage` directly — only services do
- Pages contain no business logic
- State priority: local state → Context → (no global store currently)
- Form schemas use `z.input<typeof schema>` for form values; Zod transforms run inside `zodResolver` at submit time

## Slash commands

`/commit` — analyzes `git diff`, picks the correct Conventional Commits type and scope, and creates the commit. All messages must be in English.
