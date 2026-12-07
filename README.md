# React + TypeScript + Vite + Tailwind CSS

This template provides a minimal setup to get React working in Vite with HMR, Tailwind CSS, and some Oxlint rules.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) `^20.19.0` or `>=22.12.0` (required by Vite 8)
- [pnpm](https://pnpm.io/) `10` or newer

### Install

```sh
pnpm install
```

The project pins `nodeLinker: hoisted` in [`pnpm-workspace.yaml`](pnpm-workspace.yaml) (pnpm v11+ reads settings there instead of `.npmrc`), so installs also work on Windows machines without symlink privileges.

### Develop

```sh
pnpm dev
```

Starts the Vite dev server at <http://localhost:5173> with hot module replacement.

### Build and preview

```sh
pnpm build
pnpm preview
```

`pnpm build` type-checks the project with `tsc -b` and bundles it into `dist/`. `pnpm preview` serves that production build locally.

### Lint

```sh
pnpm lint
```

Runs [Oxlint](https://oxc.rs/docs/guide/usage/linter) over the project.

## Tailwind CSS

Styling is done with [Tailwind CSS](https://tailwindcss.com/) v4 through the official [`@tailwindcss/vite`](https://tailwindcss.com/docs/installation/using-vite) plugin, so no PostCSS config is needed. Fonts are defined under `@theme` in [`src/index.css`](src/index.css), and utility classes are used directly in the components. Dark mode follows the system preference via Tailwind's `dark:` variant.

## Shells

The app boots into one of two shells, picked by a one-line switch in [`src/App.tsx`](src/App.tsx). The website shell is the default.

### Website shell (`src/site/`)

The website shell doubles as a live demo of the component library: every control and layout block on the page is imported from `@lib`.

- [`src/site/SiteApp.tsx`](src/site/SiteApp.tsx) — the demo page: a hero, a component showcase (Button, ButtonLink, Badge, Card), and content sections composed from the library's layout primitives
- [`src/site/Header.tsx`](src/site/Header.tsx) — sticky header with a responsive nav that collapses to a toggle menu on small screens (uses `ButtonLink` and `Container` from the library)
- [`src/site/Footer.tsx`](src/site/Footer.tsx) — footer built on the library's `Container`

### Web app shell (`src/web/`)

- [`src/web/WebApp.tsx`](src/web/WebApp.tsx) — full-viewport app frame with stat cards and a placeholder activity feed
- [`src/web/Sidebar.tsx`](src/web/Sidebar.tsx) — app navigation: a static column on desktop, an overlay drawer on mobile
- [`src/web/Topbar.tsx`](src/web/Topbar.tsx) — top bar with the drawer toggle and a search field

### Switching shells

Open [`src/App.tsx`](src/App.tsx) and swap the import:

```tsx
// import SiteApp from './site/SiteApp'
import WebApp from './web/WebApp'

export default WebApp
```

Only the active shell is bundled. The shells are fully independent, so you can keep just one and delete the other folder once you settle on a direction.

## Component library (`src/lib/`)

`src/lib/` is a self-contained React + TypeScript component library. Components import only React and each other via relative paths — never app code — so the folder transplants as-is into any Vite + React + Tailwind v4 project. See [`src/lib/README.md`](src/lib/README.md) for the authoring conventions, the step-by-step walkthrough for adding components, and the transplant guide.

- [`src/lib/index.ts`](src/lib/index.ts) — the public barrel export; one export line per component
- [`src/lib/components/button/`](src/lib/components/button/) — `Button` and `ButtonLink` (variants, sizes, `forwardRef`)
- [`src/lib/components/badge/`](src/lib/components/badge/) — `Badge` status labels
- [`src/lib/components/card/`](src/lib/components/card/) — `Card` bordered container
- [`src/lib/components/container/`](src/lib/components/container/), [`section/`](src/lib/components/section/), [`section-heading/`](src/lib/components/section-heading/) — the layout primitives the site shell is composed from
- [`src/lib/utils/cn.ts`](src/lib/utils/cn.ts) — dependency-free className joiner

App code imports from it through the `@lib` alias, wired in [`vite.config.ts`](vite.config.ts) (`resolve.alias`) and [`tsconfig.app.json`](tsconfig.app.json) (`paths`). The website shell is a live demo of the whole library — see the "Components" section of the page.

### Building the library as a package

```sh
pnpm build:lib
```

Bundles `src/lib` into `dist-lib/`: an ESM bundle, `.d.ts` declarations under `dist-lib/types/`, and a `package.json` (from [`lib.package.json`](lib.package.json)) with React as a peer dependency. Consume it from another project via `npm pack` or a `file:`/workspace dependency.

## Working with the layout

### Where things live

- [`src/site/SiteApp.tsx`](src/site/SiteApp.tsx) — the demo page, assembled entirely from `@lib` components: a hero, a component showcase, and content sections inside a root `<div>` that stretches to full viewport height
- [`src/site/Header.tsx`](src/site/Header.tsx) — sticky header; the `links` array at the top drives both the desktop nav and the mobile menu
- [`src/site/Footer.tsx`](src/site/Footer.tsx) — footer; edit its `links` array to change the footer links
- [`src/lib/`](src/lib/) — the transplantable component library (see the "Component library" section above)
- [`src/index.css`](src/index.css) — Tailwind entry point: fonts under `@theme` and global base styles

### The section recipe

The section recipe is encapsulated in the library: `Section` draws the hairline separator and keeps anchor targets clear of the sticky header, `Container` is the content column, and `SectionHeading` renders the title block. A new page section is just:

```tsx
<Section id="your-section">
  <Container className="py-16 sm:py-24">
    <SectionHeading title="Section title" description="Optional supporting copy." />
    {/* section content */}
  </Container>
</Section>
```

- `Container` caps the width (`max-w-6xl`) and adds the page gutters (`px-4 sm:px-6`); pass the vertical rhythm via `className` as above.
- `Section` draws the top hairline (`border-t`) by default — pass `bordered={false}` to merge a section visually with the one above (the hero does this).
- Every component still accepts plain Tailwind `className`s, so the raw recipe works unchanged if you prefer to hand-roll a section.

### Adding a new section

1. Add the snippet above to `<main>` in [`src/site/SiteApp.tsx`](src/site/SiteApp.tsx).
2. Add `{ href: '#your-section', label: 'Your section' }` to the `links` array in [`src/site/Header.tsx`](src/site/Header.tsx) — the desktop nav and the mobile menu update automatically.
3. Check it at mobile and desktop widths with `pnpm dev`.

### Resizing the site

The content column width now lives in one place: `max-w-6xl` in [`src/lib/components/container/Container.tsx`](src/lib/components/container/Container.tsx). The header, footer, and every section use that component, so editing it resizes the whole site at once.

### Colors and dark mode

- The skeleton uses Tailwind's `neutral-*` palette with `dark:` variants; dark mode follows the OS setting (`prefers-color-scheme`), Tailwind's default behavior.
- To rebrand, swap `neutral-*` for another grayscale (`zinc-*`, `stone-*`) or your own accent colors. The buttons use inverted tones (`bg-neutral-950 text-neutral-50` in light mode, flipped in dark mode), so update both sides of each `dark:` pair together.
- To add a manual toggle instead of following the OS, switch to class-based dark mode: add `@custom-variant dark (&:where(.dark, .dark *));` to [`src/index.css`](src/index.css) and toggle a `dark` class on `<html>` — see the [Tailwind dark mode docs](https://tailwindcss.com/docs/dark-mode).

### Typography

Font stacks live under `@theme` in [`src/index.css`](src/index.css) as `--font-sans` and `--font-mono`, which the `font-sans` and `font-mono` utilities use. Replace those stacks to rebrand the type; add further `--font-*` tokens to get matching utility classes.

### Breakpoints

The layout uses `sm:` (≥ 640px) and `lg:` (≥ 1024px):

- below `sm`: the nav collapses into the hamburger menu and the feature cards stack in one column
- at `sm`: cards go to two columns and section padding increases
- at `lg`: cards go to three columns

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Primary documentation sources

Official documentation for the technologies used in this repo:

- [React](https://react.dev/) — components, hooks, and JSX. The [API reference](https://react.dev/reference/react) covers every hook and API; [hooks](https://react.dev/reference/react/hooks) is the page you will use most.
- [TypeScript](https://www.typescriptlang.org/docs/) — the handbook and language reference, plus the [tsconfig reference](https://www.typescriptlang.org/tsconfig) for the compiler options in this project.
- [Vite](https://vite.dev/guide/) — dev server, production builds, and configuration; see the [config reference](https://vite.dev/config/) for `vite.config.ts` options.
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) — the React plugin (Oxc-powered) wired into this template.
- [Tailwind CSS](https://tailwindcss.com/docs/) — v4 utility classes, [`@theme`](https://tailwindcss.com/docs/theme), [`dark:` variants](https://tailwindcss.com/docs/dark-mode), and the [`@tailwindcss/vite`](https://tailwindcss.com/docs/installation/using-vite) plugin used here.
- [pnpm](https://pnpm.io/) — the package manager; start with [installation](https://pnpm.io/installation) and [CLI commands](https://pnpm.io/cli/add).
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) — the linter, including the [rules reference](https://oxc.rs/docs/guide/usage/linter/rules) for configuring [`.oxlintrc.json`](.oxlintrc.json).
- [Node.js](https://nodejs.org/docs/latest/api/) — the runtime; the [API docs](https://nodejs.org/docs/latest/api/) cover the standard library available to tooling.
