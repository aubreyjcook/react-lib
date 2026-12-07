# Component library (`src/lib`)

Self-contained React + TypeScript components shared across projects. The
folder is deliberately standalone: components import only from `react` and
from inside this folder (relative paths), so the whole directory can be
copied into another Vite + React project and used as-is. The site shell
(`src/site/`) doubles as a live demo of everything exported here.

## Layout

- `index.ts` — the public barrel export; every consumable symbol is
  re-exported here
- `components/<name>/` — one folder per component: the component itself, its
  barrel `index.ts`, and any private helpers or tests it needs
- `utils/` — shared dependency-free helpers (currently just `cn`)

## Authoring conventions

Every component follows the same rules — that is what keeps the folder
transplantable:

1. **Imports** — only from `react` and relative paths inside `src/lib`.
   Never app code, global CSS, assets, or path aliases.
2. **Named exports** — `export const MyThing` and `export type
   MyThingProps`. No default exports, so barrels stay uniform.
3. **Element pass-through** — props extend `ComponentProps<'button'>` (or
   whichever element the component renders) and the rest are spread, so
   native props like `onClick`, `aria-*`, `disabled`, and `id` work for
   free.
4. **`forwardRef`** — used even though the app runs React 19, so components
   also work in React 18 codebases.
5. **Styling** — Tailwind utilities only: default palette, with `dark:`
   pairs for dark mode. No inline styles, CSS files, or app-specific theme
   tokens; the host project's Tailwind theme provides everything.
6. **`className` merge** — accept `className` and pass it last through
   `cn()`, so consumers can override styles (later classes win).
7. **Defaults** — sensible defaults for every optional prop, and
   `type="button"` on buttons so they never accidentally submit forms.
8. **Accessibility** — `focus-visible` outline and disabled states
   (`disabled:pointer-events-none disabled:opacity-50`) on interactive
   components.
9. **Type re-exports** — types go through `export type` (required by
   `verbatimModuleSyntax`).

## Adding a component

Follow the steps below. `Badge` — which ships in the library — is used as
the worked example, and the site shell's "Components" showcase is its live
demo.

### 1. Create the component file

Create `components/<name>/<Name>.tsx` — the folder in kebab-case, the
component file in PascalCase:

```tsx
// src/lib/components/badge/Badge.tsx
import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger'

export type BadgeProps = ComponentProps<'span'> & {
  /** Visual style of the badge. */
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    'bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300',
  success:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  warning:
    'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  danger: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
}

/**
 * A small status label, sized for inline use next to headings or list rows.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'neutral', className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
})
```

### 2. Add the component barrel

Create `components/<name>/index.ts` re-exporting the component and its types:

```ts
// src/lib/components/badge/index.ts
export { Badge } from './Badge'
export type { BadgeProps, BadgeVariant } from './Badge'
```

### 3. Register the component in the public barrel

Add one line (two for the types) to `src/lib/index.ts`:

```ts
export { Badge } from './components/badge'
export type { BadgeProps, BadgeVariant } from './components/badge'
```

### 4. Check it visually in the app

Import it in a shell and render a few configurations — the site shell's
"Components" showcase in `src/site/SiteApp.tsx` is the natural place:

```tsx
import { Badge } from '@lib'

<Badge>New</Badge>
<Badge variant="success">Shipped</Badge>
<Badge variant="warning">Needs review</Badge>
<Badge variant="danger">Blocked</Badge>
```

### 5. Verify

```sh
pnpm lint      # oxlint rules
pnpm build     # tsc -b type-checks everything under src/, library included
pnpm build:lib # confirm the published package surface still compiles
```

Then `pnpm dev` and check the component at a few breakpoints and in dark
mode.

### Where things go

- **Private helpers** used by a single component live in that component's
  folder; only the component and its public types go in the barrel.
- **Shared helpers** used by two or more components move to `utils/` and are
  exported from `src/lib/index.ts` (like `cn`).
- **Bigger components** may use several files in their folder — e.g.
  `Button.tsx` plus `Button.test.tsx` once a test runner is added — as long
  as the barrel exports only the public parts.
- **State** stays local (`useState` and friends). The library never reads
  app context, stores, or global state — components must stay transplantable.

### Naming and API checklist

- Folder `kebab-case`, component file `PascalCase`, props type
  `<Name>Props`.
- `variant`/`size` style props use a string union plus a
  `Record<Variant, string>` class lookup, following `Button`.
- JSDoc on the component and on every prop — it ships with the `.d.ts`
  files in `pnpm build:lib`.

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
