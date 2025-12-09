# Tabeeb Turborepo

Monorepo for the Tabeeb apps and shared packages, powered by [Turbo](https://turbo.build/) and **npm workspaces**.

## Workspaces

- `apps/landing-web`: Next.js marketing/landing site
- `apps/dashboard-admin`: Vite + React admin dashboard
- `packages/ui`: shared UI components
- `packages/api-client`: shared API client
- `packages/eslint-config`: shared ESLint config
- `packages/typescript-config`: shared TypeScript configs
- `packages/types`: shared type definitions

## Requirements

- Node.js >= 18
- npm 10.x (pinned via `packageManager: npm@10.9.3`)

## Install

Run once at the repo root:

```sh
npm install
```

> Note: `.npmrc` sets `legacy-peer-deps=true` so installs succeed while `eslint-plugin-tailwindcss` still declares a Tailwind CSS v3 peer dependency.

## Common scripts (from repo root)

- `npm run dev`: start all dev tasks via Turbo
- `npm run dev:landing`: start only `landing-web`
- `npm run dev:admin`: start only `dashboard-admin`
- `npm run build`: build all workspaces
- `npm run lint`: lint all workspaces
- `npm run check-types`: TypeScript checks across workspaces

To target a single workspace with Turbo filters, add `-- --filter=<workspace>`:

```sh
npm run dev -- --filter=landing-web
npm run build -- --filter=dashboard-admin
```

## Turbo CLI without global install

```sh
npx turbo run dev --filter=landing-web
npx turbo run build
```

## Remote caching (optional)

```sh
npx turbo login
npx turbo link
```

## Useful links

- [Turbo tasks](https://turbo.build/repo/docs/core-concepts/monorepos/running-tasks)
- [Turbo caching](https://turbo.build/repo/docs/core-concepts/caching)
- [Turbo filters](https://turbo.build/repo/docs/core-concepts/monorepos/filtering)
