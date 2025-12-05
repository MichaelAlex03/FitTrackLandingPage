# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Tooling and commands

This is a TypeScript Next.js App Router project located under `src/app` and managed with npm (a `package-lock.json` is present).

### Install dependencies

```bash
npm install
```

### Local development

Runs the Next.js dev server on port 3000:

```bash
npm run dev
```

Then open `http://localhost:3000` in a browser. The main page is served from `src/app/page.tsx`.

### Build and production start

Create an optimized production build:

```bash
npm run build
```

Start the production server (after `npm run build`):

```bash
npm run start
```

### Linting

ESLint is configured via `eslint.config.mjs` using `eslint-config-next` presets.

Run the full lint suite:

```bash
npm run lint
```

Lint a specific file (useful while iterating on a change):

```bash
npx eslint src/app/page.tsx
```

### Tests

There is currently no test runner or `test` script defined in `package.json`. Before expecting `npm test` or single-test commands to work, add a test framework (e.g. Jest or Vitest) and corresponding scripts.

## High-level architecture

### Framework and runtime

- Next.js 16 with the App Router, using TypeScript and React 19.
- Source code is rooted at `src/` with the application entry points in `src/app`.
- `tsconfig.json` defines a path alias `@/*` → `./src/*` for future use in internal imports.

### App structure (`src/app`)

- `src/app/layout.tsx`
  - Declares global `<html>` and `<body>` structure for all routes.
  - Imports `./globals.css` to apply global styles.
  - Configures Geist and Geist Mono via `next/font/google`, exposing them as CSS variables (`--font-geist-sans`, `--font-geist-mono`) applied on the `<body>`.
  - Exports `metadata` with the default title/description for the app.

- `src/app/page.tsx`
  - Implements the root (`/`) route component `Home`.
  - Uses `next/image` for optimized images and references assets like `/next.svg` and `/vercel.svg`.
  - Layout is built with Tailwind-style utility classes (flexbox-centered shell with a main content card) and links out to Vercel templates, the Next.js learning center, and docs.

Additional routes and nested layouts should be added under `src/app/**` following standard Next.js App Router conventions.

### Configuration and tooling files

- `next.config.ts`
  - Exports a minimal `NextConfig` object with a placeholder comment for future configuration.
  - This is the place to add custom Next.js features (rewrites, redirects, experimental flags, etc.).

- `tsconfig.json`
  - Strict TypeScript settings (`strict: true`, `noEmit: true`) with module/bundler-compatible options.
  - Includes the Next.js TypeScript plugin (`"plugins": [{ "name": "next" }]`).
  - Includes all `*.ts`, `*.tsx`, and `*.mts` files plus generated `.next` type definitions.

- `eslint.config.mjs`
  - Uses `eslint/config` with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` for framework-aware linting.
  - Overrides default ignores via `globalIgnores`, explicitly ignoring build artifacts like `.next/**`, `out/**`, and `build/**`, plus `next-env.d.ts`.

### Styling and assets

- Global CSS is in `src/app/globals.css`, imported once in `src/app/layout.tsx`.
- Tailwind CSS v4 and `@tailwindcss/postcss` are present as dev dependencies; utility classes are used directly in React components (no custom Tailwind config file is currently present).
- Image and favicon assets follow standard Next.js conventions (e.g., `src/app/favicon.ico` and SVGs referenced by `next/image`).
