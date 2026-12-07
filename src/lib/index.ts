// Public entry point of the component library. Everything a consuming project
// may import is re-exported here. Nothing in src/lib imports app code, so the
// whole folder transplants as-is into any Vite + React project.
//
// App code (in this repo or elsewhere) imports from it via the `@lib` alias:
//
//   import { Button } from '@lib'

export { Button } from './components/button'
export type { ButtonProps, ButtonSize, ButtonVariant } from './components/button'

export { cn } from './utils/cn'
