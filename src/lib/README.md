# Component library (`src/lib`)

Self-contained React + TypeScript components shared across projects. The
folder is deliberately standalone: components import only from `react` and
from inside this folder (relative paths), so the whole directory can be
copied into another Vite + React project and used as-is.

## Layout

- `index.ts` — the public barrel export; every consumable symbol is
  re-exported here
- `components/<name>/` — one folder per component: the component itself, its
  barrel `index.ts`, and any private helpers or tests it needs
- `utils/` — shared dependency-free helpers (currently just `cn`)

## Adding a component

1. Create `components/my-thing/MyThing.tsx`. Import only from `react` and
   from inside `src/lib` via relative paths — never from app code, global
   CSS, or assets.
2. Create `components/my-thing/index.ts` re-exporting the component and its
   prop types (`export type` for types).
3. Add one export line for it to `src/lib/index.ts`.
4. Use it from app code via the alias: `import { MyThing } from '@lib'`.

## Transplanting to another project

1. Copy `src/lib` into the target project (keeping it outside the app's own
   feature code, e.g. as `src/lib` there too).
2. The target project must provide:
   - **React ≥ 18** — the components use `ComponentProps` and `forwardRef`,
     both available since React 18.
   - **Tailwind CSS v4** — components are styled with Tailwind utility
     classes (default palette only, so any Tailwind v4 setup works, whatever
     its theme). In a Vite project that means the `@tailwindcss/vite` plugin
     plus `@import "tailwindcss"` in the app CSS.
3. Recommended: replicate the `@lib` alias in the target's `vite.config.ts`
   (`resolve.alias`) and `tsconfig.json` (`paths`) — copy the snippets from
   this repo. Without the alias, relative imports work too.

## Building as a package

```sh
pnpm build:lib
```

produces `dist-lib/` — an ESM bundle, `.d.ts` declarations under
`dist-lib/types/`, and a `package.json` with React as a peer dependency.
Consume it from another project via `npm pack` or a `file:`/workspace
dependency.
