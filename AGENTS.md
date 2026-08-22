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
- **Backend**: Laravel. The frontend communicates **only via the API**. Never access databases or backend infrastructure directly.

## Folder Rules

| Folder             | Rule                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| `app/`             | Routing and page composition only. Pages must be thin.               |
| `components/`      | Genuinely reusable, feature-agnostic components only.                |
| `features/<name>/` | All feature-specific code (components, hooks, types, service calls). |
| `hooks/`           | Shared hooks used across multiple features.                          |
| `providers/`       | React Context and application providers.                             |
| `lib/api/`         | API client and fetch helpers.                                        |
| `lib/auth/`        | Auth session/token helpers.                                          |
| `lib/utils/`       | General utility functions.                                           |
| `types/`           | Types shared across multiple features.                               |

**Do not create additional top-level folders.** Do not add files or folders until they are needed.

## Architecture Rules

1. Feature-specific code stays in `features/<name>/`. Extract to `components/` or `lib/` only when genuinely shared across features.
2. Do not place business logic, API calls, or feature state in `app/`.
3. Components must not call APIs directly — use `lib/api/` or the feature's service layer.
4. Do not hardcode API URLs. Use environment variables.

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
npm run format:check   # Prettier (check only — use in CI)
```

Before committing: `npm run typecheck && npm run lint && npm run format:check`

## Do Not

- Do not reinitialise the project.
- Do not modify or replace the Git configuration.
- Do not change the folder structure.
- Do not modify `next.config.ts`, `tsconfig.json`, or `eslint.config.mjs` without a justified reason.
- Do not implement Bexis features unless explicitly instructed.
