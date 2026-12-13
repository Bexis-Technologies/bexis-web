<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Bexis Web — Agent Rules

> Full details in [`docs/architecture.md`](docs/architecture.md) and [`docs/coding-standards.md`](docs/coding-standards.md).

## Project Context

- **Framework**: Next.js (App Router), TypeScript, Tailwind CSS.
- **Scope**: Public marketing site only — landing, product/feature, pricing and public resources.
- **Authenticated app**: Laravel + Inertia + React in the separate `bexis-api` repository. Authentication, onboarding, dashboards and workspaces do not belong here.

## Folder Rules

| Folder                | Rule                                                        |
| --------------------- | ----------------------------------------------------------- |
| `app/`                | Routing and page composition only. Pages must be thin.      |
| `app/(marketing)/`    | Public site routes. New pages go here.                      |
| `components/shared/`  | Genuinely reusable, feature-agnostic composites only.       |
| `features/marketing/` | Public feature code (components, hooks, types).             |
| `providers/`          | React Context and application providers.                    |
| `lib/`                | Cross-feature utilities and configuration (e.g. `app-url`). |

Create `hooks/`, `types/` or a feature sub-folder only when the first real file needs it. **Do not create additional top-level folders or `.gitkeep` scaffolding.**

## Architecture Rules

1. Feature-specific code stays in `features/marketing/<name>/`. Extract to `components/shared` or `lib/` only when genuinely shared.
2. Do not place business logic or feature state in `app/`.
3. Public CTAs that lead to login, sign up or onboarding must use `appRoutes` from `lib/app-url.ts`. Never hardcode the authenticated app's URL or copy its routes here.
4. Do not add authentication, sessions, dashboards, employer/candidate workspaces, recruitment application flows, Inertia or API client code to this repository.
5. Preserve the existing landing page design and behaviour. Do not redesign, rebuild or add pages unless explicitly instructed.
6. Keep error and not-found pages free of feature imports.

## Code Conventions

- TypeScript everywhere. Avoid `any`; prefer `unknown` + type guard.
- Functional components only. Prefer Server Components; add `"use client"` only when required.
- Naming: components `PascalCase`, hooks `useCamelCase`, files `kebab-case` (except Next.js special files).
- Do not introduce new global state management, CSS frameworks, or dependencies without approval.
- Keep components accessible. Handle loading, empty, error, and success states.
- Prefer simple solutions. Do not abstract prematurely.

## Tooling

```bash
npm run typecheck      # TypeScript type-check
npm run lint           # ESLint
npm run lint:fix       # ESLint with auto-fix
npm run format         # Prettier (write)
npm run format:check   # Prettier (check only; see formatting backlog)
npm run build          # Production build
npm run check          # typecheck + lint
```

Before committing: `npm run check`. Run `npm run format` on files you change. Before deploying: `npm run build`.

## Do Not

- Do not reinitialise the project.
- Do not modify or replace the Git configuration.
- Do not restructure folders without updating `docs/architecture.md` and this file.
- Do not modify `next.config.ts`, `tsconfig.json`, or `eslint.config.mjs` without a justified reason.
- Do not implement Bexis features or redesign existing UI unless explicitly instructed.
- Do not add authenticated or dashboard routes to this repository.
