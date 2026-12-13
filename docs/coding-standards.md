# Coding Standards

Practical conventions for consistent, maintainable frontend code in this repository. For the layer map and routing rules, see [`architecture.md`](architecture.md).

---

## TypeScript

- **Use TypeScript throughout.** All files must be `.ts` or `.tsx`.
- **Prefer explicit, meaningful types** for public APIs, function signatures and module exports.
- **Avoid `any`.** If unavoidable, add a comment explaining why. Prefer `unknown` with a type guard.
- **Model props and data explicitly.** Use the smallest accurate types; do not add speculative shared types.
- **Feature-specific types** belong in `features/<scope>/<feature>/types.ts`.
- **Cross-feature types** go in `types/` — create the folder only when the first shared type needs it.

---

## React / Next.js

- **Functional components only.** No class components.
- **Follow App Router conventions.** Understand Server vs Client Components before writing code.
- **Prefer Server Components.** Add `"use client"` only for state, effects, event handlers or browser APIs.
- **Keep components focused.** Split components that mix layout, data fetching and complex state.
- **Compose instead of drilling.** Use `children`/slots or context; do not add a provider for every problem.
- **Route groups are structural.** `(marketing)` holds the public site. Do not add authenticated or dashboard routes to this repository.

---

## Naming

| Thing                   | Convention                                               | Example                                                |
| ----------------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| Components              | PascalCase                                               | `UserAvatar`, `JobCard`                                |
| Hooks                   | camelCase, prefixed with `use`                           | `useDebounce`, `useTheme`                              |
| Functions / variables   | camelCase                                                | `formatDate`, `isLoading`                              |
| Constants               | UPPER_SNAKE_CASE for true constants; camelCase otherwise | `MAX_FILE_SIZE`, `defaultTimeout`                      |
| Files (general)         | kebab-case                                               | `job-card.tsx`, `use-debounce.ts`                      |
| Files (Next.js special) | As required by Next.js                                   | `layout.tsx`, `page.tsx`, `error.tsx`, `not-found.tsx` |

---

## Components

| Component type                            | Location                                 |
| ----------------------------------------- | ---------------------------------------- |
| Shared composite (reused across features) | `components/shared/`                     |
| Feature-specific                          | `features/<scope>/<feature>/components/` |

> Do not place a feature-specific component in `components/` just because it is reused within that feature.

> There is no generic UI-primitives layer. Build simple elements with Tailwind utilities and keep Bexis-specific components in `components/shared` or the relevant feature.

---

## State management

- **Prefer local state** (`useState`, `useReducer`) for local UI state.
- **Use server state consistently** if a data library is adopted (React Query/SWR). Do not duplicate server data in local state.
- **Do not add global state management** (Zustand, Redux) without a demonstrated need that Context and server state cannot meet.

---

## Links to the authenticated app

- **Never hardcode the authenticated app's URL.** Use `appRoutes` from `lib/app-url.ts`, which reads `NEXT_PUBLIC_APP_URL`.
- **Authentication lives elsewhere.** Do not build login, registration, password reset, onboarding or workspace UI in this repository.
- **No API calls.** This site does not talk to the Laravel API; keep it a static marketing surface.

---

## Styling

- **Tailwind CSS** is the styling approach. Do not add another CSS framework without approval.
- Prefer utility classes in JSX; avoid inline styles except where Tailwind cannot express the value.
- Keep the existing light/dark token usage intact; do not introduce one-off colours when a token exists.
- Preserve the existing landing page design unless explicitly asked to change it.

---

## General

- **Prefer simple solutions.** Do not abstract until there is a repeated need.
- **Do not create files or folders until they are needed.** No `.gitkeep` scaffolding.
- **Do not introduce a dependency** when existing code solves the problem.
- **Do not modify project configuration** (`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`) without a clear, justified reason.
- **Keep domain logic out of shared UI.** Generic components must not know about jobs, users or companies.
- **Keep components accessible.** Semantic HTML, ARIA where needed, keyboard navigable.
- **Handle all UI states.** Loading, empty, error and success where data is involved.
- **Preserve existing visual design.** UI ownership sits with the frontend developer.

---

## Formatting and linting

### ESLint

Configured in [`eslint.config.mjs`](../eslint.config.mjs) with `eslint-config-next` (Core Web Vitals + TypeScript).

```bash
npm run lint
npm run lint:fix
```

### Prettier

Configured in [`.prettierrc`](../.prettierrc). The pre-commit hook runs `lint-staged`.

```bash
npm run format
npm run format:check
```

### TypeScript

```bash
npm run typecheck
```

### Before pushing

```bash
npm run check
```

This runs typecheck and lint. Run `npm run format` on files you change; the pre-commit hook also formats staged files. A production build (`npm run build`) should pass before deployment.

> **Known backlog:** `npm run format:check` currently reports pre-existing repo-wide formatting issues (mixed line endings and unformatted files). Run `npm run format` on files you change; a dedicated formatting pass is tracked as separate work.
