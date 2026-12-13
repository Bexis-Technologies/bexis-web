# Architecture

This document describes the layers of `bexis-web` and the rules for where code belongs.

---

## Scope

`bexis-web` is the **public marketing site** only. It owns landing, product/feature, pricing and public resource pages.

The authenticated product — authentication, onboarding, candidate and company workspaces — lives in the Laravel repository (`bexis-api`) built with Laravel + Inertia + React. This repository must not implement or proxy those responsibilities.

| Area              | Location                                | Notes                             |
| ----------------- | --------------------------------------- | --------------------------------- |
| Public marketing  | `app/(marketing)`, `features/marketing` | The only product scope owned here |
| Authenticated app | `bexis-api` (separate repository)       | Laravel + Inertia + React         |
| Shared UI/support | `components/shared`, `lib`, `providers` | Public-site infrastructure        |

---

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 with `tw-animate-css`
- `lucide-react` icons

---

## Directory structure

```
app/
  (marketing)/
    page.tsx                  # / — landing page
  layout.tsx                  # Root layout: fonts, metadata, ThemeProvider, ThemeToggle
  error.tsx                   # Route-level error boundary
  global-error.tsx            # Last-resort boundary (renders its own html/body)
  not-found.tsx               # 404
  globals.css                 # Tailwind entry and public theme tokens

components/
  shared/                     # Cross-feature composites (theme toggle)

features/
  marketing/
    landing/
      components/             # Landing page composition and sections

lib/
  app-url.ts                  # Authenticated-app base URL and public CTA routes

providers/
  theme-provider.tsx          # Light/dark theme context

docs/                         # Architecture and coding standards
```

---

## Routing

- **`app/` is routing and composition only.** Pages stay thin and delegate to a feature component.
- **Route groups do not change URLs.** `app/(marketing)/page.tsx` serves `/`.
- **New public pages go under `app/(marketing)/`.** Keep their components in `features/marketing/<name>/`.
- **No authenticated routes belong here.** Do not add login, registration, password reset, onboarding, dashboard or workspace routes.
- **Special files:** `error.tsx`, `not-found.tsx`, `global-error.tsx`, `layout.tsx`, `loading.tsx` follow Next.js conventions and live in `app/`.
- **Server Components are the default.** Add `"use client"` only when a component needs state, effects, event handlers or browser APIs.

Current public URL:

| URL | File                       |
| --- | -------------------------- |
| `/` | `app/(marketing)/page.tsx` |

Unknown URLs render `app/not-found.tsx`.

---

## Feature structure

A feature owns everything specific to it:

```
features/marketing/<feature>/
  components/        # UI for this feature
  types.ts           # Types specific to this feature (create when needed)
  hooks/             # Feature-only hooks (create when first needed)
```

Rules:

1. Feature-specific code stays in the feature. Do not promote it to `components/shared` or `lib` until it is used by more than one feature.
2. Features must not import from another feature's internals. Shared behaviour moves down to `components/shared`, `lib` or `providers`.
3. Do not create empty folders or placeholder files. Add a folder when the first real file needs it.

---

## Shared code

| Location             | Use for                                                 |
| -------------------- | ------------------------------------------------------- |
| `components/shared/` | Composite components used by multiple features          |
| `providers/`         | React context providers                                 |
| `lib/`               | Cross-feature helpers and configuration (`app-url.ts`)  |
| `types/`             | Cross-feature types — create only when genuinely shared |

`components/shared` must not import feature code.

---

## External links to the authenticated app

Authentication and the workspaces are served by the Laravel app. Public CTAs (login, sign up, apply) link there through `lib/app-url.ts`, which reads `NEXT_PUBLIC_APP_URL`:

```ts
import { appRoutes } from '@/lib/app-url';

<Link href={appRoutes.login}>Login</Link>;
```

Do not hardcode the authenticated app's URL or duplicate its routes in this repository.

---

## Error handling

| File                   | Responsibility                                             |
| ---------------------- | ---------------------------------------------------------- |
| `app/error.tsx`        | Catches render/data errors in the app tree; offers retry   |
| `app/global-error.tsx` | Catches failures in the root layout; renders its own shell |
| `app/not-found.tsx`    | 404 response                                               |

Keep all three free of feature imports so they keep working if feature code changes.

---

## Environment

| Variable               | Scope  | Notes                                     |
| ---------------------- | ------ | ----------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL used by `metadataBase` |
| `NEXT_PUBLIC_APP_URL`  | Public | Base URL of the authenticated Laravel app |

`NEXT_PUBLIC_*` values are inlined at build time — restart the dev server after changing them. `.env.example` documents the contract; real `.env*` files are ignored.

---

## Boundaries

- No authentication, session handling or auth utilities.
- No candidate, employer, dashboard or recruitment application functionality.
- No Inertia, Laravel session or API client code in this repository.
- `bexis-api` is read-only from this project's perspective; do not modify it here.
