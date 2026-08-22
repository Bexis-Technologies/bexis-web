# Architecture

This document describes the frontend folder structure and the responsibilities of each layer.

---

## Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Laravel (communicated with exclusively through the API)

---

## Folder Structure

```
app/
  (auth)/             # Auth route group (login, register, etc.)
  (dashboard)/        # Dashboard route group (app pages)
  layout.tsx          # Root layout
  page.tsx            # Root page

components/
  ui/                 # Primitive, reusable UI components (buttons, inputs, etc.)
  layout/             # Layout-level components (header, sidebar, footer, shell)
  shared/             # Composite components shared across multiple features

features/
  auth/               # Authentication feature
  assistants/         # AI assistants feature
  conversations/      # Conversations feature
  knowledge/          # Knowledge base feature
  documents/          # Document management feature
  notifications/      # Notifications feature

hooks/                # Shared React custom hooks
providers/            # React Context providers and application-level providers
lib/
  api/                # API client, fetch helpers, request/response handling
  auth/               # Auth helpers (session, token handling, etc.)
  utils/              # General utility and helper functions

types/                # Shared TypeScript type definitions
public/               # Static assets served directly
tests/                # Tests (unit, integration, etc.)
```

---

## Layer Responsibilities

### `app/`

Handles **Next.js routing and page-level composition only**.

- Route segments and layouts live here.
- Pages should be thin: import and compose components/features rather than containing logic directly.
- Route groups `(auth)` and `(dashboard)` organise routes without affecting the URL.
- Do not place business logic, API calls, or feature-specific state in `app/`.

### `components/`

Contains **genuinely reusable UI components** — components that are not tied to any specific feature.

| Sub-folder | Contents                                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------------------------- |
| `ui/`      | Primitive components: buttons, inputs, badges, modals, tooltips, etc.                                      |
| `layout/`  | Structural/layout components: page shell, header, sidebar, footer.                                         |
| `shared/`  | Composite components reused across multiple features (e.g., a shared data table, a user avatar with name). |

> **Rule**: Do not place a component in `components/` simply because it is reused _within_ a single feature. Feature-internal reuse is fine inside `features/<feature>/`. A component belongs in `components/` only when it is genuinely independent of any specific feature.

### `features/`

Contains **all feature-specific code**: components, hooks, types, utilities, and service/API calls that belong to a particular product feature.

Each feature directory may contain:

```
features/<feature>/
  components/         # UI components specific to this feature
  hooks/              # Hooks specific to this feature
  types.ts            # Types specific to this feature
  service.ts          # API calls / data access for this feature
```

> **Rule**: Feature-specific code stays in its feature directory. Only extract to `components/` or `lib/` when something is genuinely shared across multiple features.

### `hooks/`

Contains **shared React custom hooks** that are not specific to any single feature and are reused across multiple parts of the application.

Feature-specific hooks live inside `features/<feature>/hooks/` instead.

### `providers/`

Contains **React Context providers** and other application-level providers (e.g., theme, auth session context, query client providers).

### `lib/`

Contains non-UI, non-React utility code.

| Sub-folder | Contents                                                                     |
| ---------- | ---------------------------------------------------------------------------- |
| `api/`     | API client configuration, fetch wrappers, request/response helpers.          |
| `auth/`    | Auth helpers: session management, token utilities, server-side auth helpers. |
| `utils/`   | General-purpose utility functions (formatting, validation, etc.).            |

### `types/`

Contains **TypeScript types and interfaces that are shared across multiple features**. Feature-specific types live in `features/<feature>/types.ts` instead.

### `public/`

Static assets (images, fonts, icons) served directly by Next.js. No processing — reference as `/filename`.

### `tests/`

Test files. Mirror the source directory structure where applicable.

---

## Key Principles

1. **`app/` is for routing, not logic.** Keep pages thin; compose from features and components.
2. **Feature logic stays in `features/`.** Do not scatter feature-specific code across the top level.
3. **`components/` is only for genuinely reusable, feature-agnostic components.** When in doubt, keep it in the feature first.
4. **No unnecessary abstractions.** Do not create additional top-level folders or layers without a clear, justified need.
5. **No direct backend access.** The frontend communicates with the Laravel backend exclusively through the API. It must never directly access databases, queues, or other backend infrastructure.
6. **API communication belongs in `lib/api/` or the feature's service layer.** Components must not call APIs directly.
