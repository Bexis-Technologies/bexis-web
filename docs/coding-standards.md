# Coding Standards

Practical conventions for writing consistent, maintainable frontend code in this project.

---

## TypeScript

- **Use TypeScript throughout.** All files must be `.ts` or `.tsx`.
- **Prefer explicit, meaningful types.** Avoid relying on inferred types for public APIs, function signatures, and module exports.
- **Avoid `any`.** If unavoidable, add a comment explaining why. Prefer `unknown` with a type guard.
- **Use interfaces or types that accurately represent domain/API data.** Mirror the backend data shape; do not invent arbitrary intermediate shapes unless there is a clear need.
- **Feature-specific types** belong in `features/<feature>/types.ts`.
- **Shared types** used across multiple features belong in `types/`.

---

## React / Next.js

- **Use functional components.** No class components.
- **Follow Next.js App Router conventions.** Understand the difference between Server Components and Client Components before writing code.
- **Prefer Server Components by default.** Only add `"use client"` when client-side APIs, interactivity, or browser-only behaviour are actually required.
- **Keep components focused and reasonably small.** If a component is doing too much, split it.
- **Avoid unnecessary prop drilling.** Use composition (passing `children`, slots) or providers where appropriate — but do not reach for a provider for every problem.

---

## Naming

| Thing                   | Convention                                                               | Example                                              |
| ----------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------- |
| Components              | PascalCase                                                               | `UserAvatar`, `ConversationList`                     |
| Hooks                   | camelCase, prefixed with `use`                                           | `useConversations`, `useDebounce`                    |
| Functions / variables   | camelCase                                                                | `formatDate`, `isLoading`                            |
| Constants               | UPPER_SNAKE_CASE where the value is a true constant; otherwise camelCase | `MAX_FILE_SIZE`, `defaultTimeout`                    |
| Files (general)         | kebab-case                                                               | `conversation-list.tsx`, `use-conversations.ts`      |
| Files (Next.js special) | As required by Next.js                                                   | `layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx` |

---

## Components

| Component type                               | Location                         |
| -------------------------------------------- | -------------------------------- |
| Primitive UI (button, input, badge, modal)   | `components/ui/`                 |
| Layout / structural (header, sidebar, shell) | `components/layout/`             |
| Shared composite (reused across features)    | `components/shared/`             |
| Feature-specific                             | `features/<feature>/components/` |

> **Do not place a feature-specific component in `components/` just because it is reused within that feature.** It belongs in the feature's own `components/` sub-directory.

> **shadcn/ui is the project's standard UI primitive library.** Components should be added to `components/ui/` and customized when necessary. Bexis-specific components should not be placed in `components/ui/`; they belong in `components/shared/` or the relevant feature.

---

## State Management

- **Prefer local React state** (`useState`, `useReducer`) for local UI state.
- **Use server-state tooling consistently** (e.g., React Query / SWR if adopted) for API/server data. Do not replicate server state in separate local state unless absolutely required.
- **Do not introduce global state management** (e.g., Zustand, Redux) unless there is a genuine, demonstrable requirement that cannot be met with Context or server state.
- **Do not duplicate server state unnecessarily.** If the data lives on the server, fetch it; do not keep a separate in-memory copy.

---

## API Communication

- **Do not call APIs directly inside components.**
- API calls belong in `lib/api/` (shared/generic API client) or in a feature's **service layer** (`features/<feature>/service.ts`).
- **Do not hardcode API base URLs or environment-specific values.** Use environment variables.
- Access environment variables only in server-side code or via explicitly exposed `NEXT_PUBLIC_` variables. Never expose secrets to the client.

---

## Styling

- **Tailwind CSS** is the project's styling approach. Do not introduce additional CSS frameworks or libraries without approval.
- Follow consistent class ordering (alphabetical or logical grouping — pick one and keep it consistent).
- **Avoid unnecessary inline styles.** Use Tailwind utility classes or CSS modules if needed.
- **Reuse existing UI components** from `components/ui/` rather than reimplementing them.
- Do not use `@apply` liberally; prefer composing utility classes directly in JSX.

---

## General

- **Prefer simple solutions.** Do not create abstractions until there is a clear, repeated need for them.
- **Don't create files or folders until they are needed.** The placeholder structure exists as a guide, not an obligation to fill every directory.
- **Don't introduce a new dependency** if existing project functionality can solve the problem.
- **Don't modify project configuration** (`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, etc.) without a clear, justified reason.
- **Keep business and feature logic out of generic UI components.** A `Button` component should not know about users, conversations, or any domain concept.
- **Keep components accessible.** Use semantic HTML, appropriate ARIA attributes, and ensure keyboard navigability.
- **Handle all UI states.** Where applicable, handle: loading, empty, error, and success states. Do not leave unhandled states that result in a broken or blank UI.

---

## Formatting & Linting

### ESLint

ESLint is configured via [`eslint.config.mjs`](../eslint.config.mjs) using `eslint-config-next` (Core Web Vitals + TypeScript rules).

```bash
# Run the linter
npm run lint

# Auto-fix where possible
npm run lint:fix
```

### Prettier

Prettier is configured via [`.prettierrc`](../.prettierrc).

```bash
# Format all files
npm run format

# Check formatting without writing changes (useful in CI)
npm run format:check
```

### TypeScript

```bash
# Type-check the entire project without emitting output
npm run typecheck
```

### Recommended workflow

Before committing:

```bash
npm run typecheck && npm run lint && npm run format:check
```
