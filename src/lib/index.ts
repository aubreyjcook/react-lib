// Public entry point of the component library. Everything a consuming project
// may import is re-exported here. Nothing in src/lib imports app code, so the
// whole folder transplants as-is into any Vite + React project.
//
// App code (in this repo or elsewhere) imports from it via the `@lib` alias:
//
//   import { Button } from '@lib'

export { Badge } from './components/badge'
export type { BadgeProps, BadgeVariant } from './components/badge'

export { Button, ButtonLink } from './components/button'
export type {
  ButtonLinkProps,
  ButtonProps,
  ButtonSize,
  ButtonVariant,
} from './components/button'

export { Card } from './components/card'
export type { CardProps } from './components/card'

export { Container } from './components/container'
export type { ContainerProps } from './components/container'

export { Section } from './components/section'
export type { SectionProps } from './components/section'

export { SectionHeading } from './components/section-heading'
export type { SectionHeadingProps } from './components/section-heading'

export { cn } from './utils/cn'
