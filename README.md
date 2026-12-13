# BEXIS Web

The public-facing BEXIS website: marketing pages, product information and other public content.

Authentication and the authenticated product live in the Laravel repository (`bexis-api`) using Laravel + Inertia + React. This repository is a standalone Next.js marketing site and must not implement login, registration, dashboards, workspaces or recruitment application flows.

## Requirements

- Node.js `>=20.9` (see `engines` in `package.json`)
- npm

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

On PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Open [http://localhost:3000](http://localhost:3000).

Public CTAs link to the authenticated app. Set `NEXT_PUBLIC_APP_URL` to its base URL; it defaults to `http://localhost:8000`.

## Scripts

| Script                 | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the Next.js dev server             |
| `npm run build`        | Production build                         |
| `npm run start`        | Serve the production build               |
| `npm run typecheck`    | TypeScript check without emitting output |
| `npm run lint`         | ESLint                                   |
| `npm run lint:fix`     | ESLint with auto-fix                     |
| `npm run format`       | Prettier (write)                         |
| `npm run format:check` | Prettier (check only)                    |
| `npm run check`        | Typecheck + lint (use before pushing)    |

## Structure

```
app/
  (marketing)/          # Public site routes (URLs unchanged by the route group)
  layout.tsx            # Root layout: fonts, theme provider, global toggle
  error.tsx             # Route error boundary
  global-error.tsx      # Last-resort error boundary
  not-found.tsx         # 404
  globals.css           # Tailwind entry and public theme tokens

components/
  shared/               # Genuinely cross-feature components

features/
  marketing/landing/    # Public landing page

lib/
  app-url.ts            # Authenticated-app URL and public CTA routes

providers/              # React context providers
```

Route groups do not appear in URLs. `app/(marketing)/page.tsx` is the site root.

## Environment

| Variable               | Scope  | Purpose                                   |
| ---------------------- | ------ | ----------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL used for metadata      |
| `NEXT_PUBLIC_APP_URL`  | Public | Base URL of the authenticated Laravel app |

Never put secrets in `NEXT_PUBLIC_*` variables. `.env.example` is committed; real env files are ignored.

## Documentation

- [`docs/architecture.md`](docs/architecture.md) - layers, routing, feature rules
- [`docs/coding-standards.md`](docs/coding-standards.md) - TypeScript, React and styling conventions
- [`AGENTS.md`](AGENTS.md) - rules for AI agents and contributors
