# Movk Nuxt Starter

[简体中文](./README.md) | English

[![Movk Nuxt](https://img.shields.io/badge/Made%20with-Movk%20Nuxt-00DC82?logo=nuxt&labelColor=020420)](https://nuxt.mhaibaraai.me)

A minimal starter template built with [Nuxt 4](https://nuxt.com), [Nuxt UI](https://ui.nuxt.com) and [Movk Nuxt](https://nuxt.mhaibaraai.me): automatic system light/dark theme, layout, ESLint, type checking, unit tests and an end-to-end API integration example out of the box, deployable to Node, Docker or static hosting.

[Movk Nuxt Documentation](https://nuxt.mhaibaraai.me) · [Nuxt UI Documentation](https://ui.nuxt.com)

## Quick Start

### Nuxt 4 Template (Root)

```bash
npm create nuxt@latest -- -t gh:mhaibaraai/movk-nuxt-starter
```

```bash
pnpm install
pnpm dev
```

### Vite + Vue 3 Template (`vue/`)

```bash
npx giget@latest gh:mhaibaraai/movk-nuxt-starter/vue my-app
cd my-app
pnpm install
pnpm dev
```

> Note: The `vue/` template targets `@movk/nuxt@^2.0.0-beta.5` with `movk({ api: true })` enabled, sharing the same Zod contract, auth callbacks, and `useClientApiFetch` pattern as the Nuxt starter.

You can also click [Use this template](https://github.com/new?template_name=movk-nuxt-starter&template_owner=mhaibaraai) on GitHub. Update `name` and `description` in `package.json` for your own project; the site title and description update automatically.

## Directory Structure

```text
app/
├── assets/          # Tailwind CSS entry and custom SVG icons
├── components/
│   └── UserList.vue # User list (filter, pagination, 4 UI states)
├── composables/
│   ├── api/         # Domain API composables (auto-imported)
│   └── useAuth.ts   # Minimal session state and button permission helper
├── layouts/
│   └── default.vue  # Default layout (header nav and color mode toggle)
├── pages/
│   ├── index.vue    # Home page (makes no business requests)
│   └── users.vue    # Minimal end-to-end contract, auth, permission and 4-state page
├── plugins/
│   └── session.client.ts # Clears local session on 401
├── app.config.ts    # App-level UI configuration
├── app.vue          # Root entry (UApp + NuxtLayout)
└── error.vue        # Global error page
shared/
└── contracts/       # Shared Zod request/response contracts
test/                # Vitest contract and session tests
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server (`http://localhost:3000`) |
| `pnpm build` | Build the SSR output to `.output` |
| `pnpm preview` | Preview the SSR build locally |
| `pnpm generate` | Build the static SPA output to `.output/public` |
| `pnpm lint` | Run ESLint (including `@nuxt/ui` Tailwind rules) |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm test` | Run contract and session unit tests |
| `pnpm clean` | Remove `node_modules`, `.nuxt`, `.output` and build artifacts |

## Backend Integration Pattern

The `/users` page connects a minimal end-to-end flow as a reference template for feature pages:

1. **Contracts ([shared/contracts/users.ts](./shared/contracts/users.ts))**: Declare request and response schemas with Zod, distinguishing required, optional and nullable fields against the backend's OpenAPI export (including Apifox). Omit unset optional filters instead of filling empty strings.
2. **API Composables ([app/composables/api/useUsers.ts](./app/composables/api/useUsers.ts))**: Group `useClientApiFetch` / `useApiFetch` calls by domain and rely on Movk's default endpoint, unwrapping and cache key rules. For endpoints returning bare arrays or objects, only set `response: { businessCheck: false, unwrap: false }` on that endpoint.
3. **Session & Permissions ([app/composables/useAuth.ts](./app/composables/useAuth.ts), [app/plugins/session.client.ts](./app/plugins/session.client.ts))**: Uses same-origin session cookies. The backend enforces authorization and CSRF protection; the frontend consumes backend-granted permissions via `can('user:create')` for display only. A `401` clears local state and cached request data; a `403` keeps the session intact.
4. **Feature Page ([app/pages/users.vue](./app/pages/users.vue))**: [app/components/UserList.vue](./app/components/UserList.vue) mounts only after sign-in, so the list is never requested anonymously. Demonstrates sign-in/sign-out, permission-gated actions, filtering/pagination, and all four UI states (loading, user-friendly error with retry, empty state and list). Inspect `error.value?.data?.response` locally during debugging without exposing raw upstream errors to end users.

## Environment Variables

Copy [`.env.example`](./.env.example) to `.env` for local development. For Docker, inject variables at runtime with `--env-file` (see [`.env.production`](./.env.production) for a production template).

| Variable | Default | Description |
| --- | --- | --- |
| `NUXT_APP_BASE_URL` | `/` | Application base path (optional; must end with `/` for sub-path deployment) |
| `NUXT_PUBLIC_MOVK_API_ENDPOINTS_DEFAULT_BASE_URL` | `/api` | Default backend API base URL (optional) |
| `NUXT_SITE_URL` | — | Public site URL (optional; used for absolute links, e.g. `https://example.com`) |
| `NUXT_APP_SECRET` | — | Session encryption secret (needed only when `movk.api.auth` session auth is enabled; optional in dev, required in production, at least 32 chars, e.g. `openssl rand -base64 32`) |
| `NUXT_SESSION_COOKIE_SECURE` | `true` | Session cookie `Secure` flag (applies when `movk.api.auth` is enabled; set `false` only for intranet HTTP) |

> [!IMPORTANT]
> Inject real secrets in the deployment environment and never commit them to the repository.

## Deployment

| Target | Build | Run | Use case |
| --- | --- | --- | --- |
| Node | `pnpm build` | `node .output/server/index.mjs` | SSR and server routes |
| Docker | `pnpm docker:build` | `pnpm docker:prod` | Containerized multi-environment deployment |
| Static hosting | `pnpm generate` | Nginx or any static server | Frontend only with a separate backend |

### Node & Docker

```bash
# Node
pnpm build
node .output/server/index.mjs

# Docker (build once, inject per-environment --env-file at runtime)
pnpm docker:build
pnpm docker:prod
```

The bundled `sharp` binary matches the build host architecture; use `--platform` when targeting a different architecture (e.g. `docker build --platform linux/amd64 -t movk-nuxt-starter .`). Copy `.env.production` to `.env.staging` (git-ignored by default) and run with `--env-file .env.staging` for other environments.

### Static Hosting & Same-Origin Proxy

1. Run `pnpm generate` and deploy `.output/public` to your web root.
2. Use the bundled [`nginx.conf`](./nginx.conf) (long-term `/_nuxt/` asset caching, pre-compressed gzip and `200.html` SPA fallback).
3. For a same-origin API proxy, replace `return 404` inside the `/api/` block of `nginx.conf` with your trusted upstream while preserving the path prefix and upstream HTTP status codes:

```nginx
proxy_pass http://backend;
proxy_connect_timeout 5s;
proxy_read_timeout 15s;
proxy_intercept_errors off;
```

> [!NOTE]
> Static hosting has no Nuxt server runtime: `server/` routes, server session auth and on-the-fly image optimization are unavailable. Only add Nuxt server routes when you need private credentials, session exchange or data aggregation.

### Sub-path Deployment

Set `NUXT_APP_BASE_URL` (ending with `/`, e.g. `/admin/`); favicon and `NuxtImg` URLs pick up the prefix automatically:

| Target | When | Example |
| --- | --- | --- |
| Node | Runtime | `NUXT_APP_BASE_URL=/admin/ node .output/server/index.mjs` |
| Docker | Runtime (no rebuild) | `docker run -p 3000:3000 -e NUXT_APP_BASE_URL=/admin/ movk-nuxt-starter` |
| Static hosting | Build time | `NUXT_APP_BASE_URL=/admin/ pnpm generate` |

For static sub-path hosting, place `.output/public` under `admin/` and update the `location` prefixes and fallback in `nginx.conf` to `/admin/` and `/admin/200.html`.

## License

[MIT](./LICENSE)
