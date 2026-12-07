import {
  Badge,
  Button,
  ButtonLink,
  Card,
  Container,
  Section,
  SectionHeading,
} from '@lib'
import Footer from './Footer'
import Header from './Header'

const features = [
  {
    title: 'Transplantable',
    description:
      'Copy src/lib into any Vite + React + Tailwind v4 project. Components import only React and each other.',
  },
  {
    title: 'Built as a package',
    description:
      'pnpm build:lib emits an ESM bundle, .d.ts declarations, and React as a peer dependency.',
  },
  {
    title: 'Type-safe',
    description:
      'Fully typed props with forwardRef support, working in React 18 and 19 codebases alike.',
  },
]

const cardDemos = [
  {
    title: 'Feature card',
    description: "The bordered container behind the 'What's included' grid below.",
  },
  {
    title: 'Composable',
    description:
      'Section, Container, and SectionHeading stack with plain Tailwind utilities.',
  },
  {
    title: 'Overridable',
    description:
      'Every component accepts className and merges it last, so you can restyle anything.',
  },
]

function App() {
  return (
    <div className="flex min-h-svh flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <Section id="home" bordered={false}>
          <Container className="py-24 text-center sm:py-32">
            <Badge>React 19 · Vite · Tailwind v4</Badge>
            <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              One component library, every project
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-neutral-600 dark:text-neutral-400">
              This site is the live demo — every control and section on the
              page comes from{' '}
              <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm dark:bg-neutral-900">
                src/lib
              </code>
              , a self-contained library that transplants as-is into any Vite
              + React project.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <ButtonLink href="#components">Browse the components</ButtonLink>
              <ButtonLink href="#features" variant="secondary">
                What's included
              </ButtonLink>
            </div>
          </Container>
        </Section>

        {/* Component showcase */}
        <Section id="components">
          <Container className="py-16 sm:py-24">
            <SectionHeading
              title="Components"
              description="Every control on this page is imported from src/lib through the @lib alias — the same imports work after transplanting the folder into another project."
            />

            <div className="mt-10 space-y-12">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  Button
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button size="sm">Small</Button>
                  <Button size="lg">Large</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  ButtonLink
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <ButtonLink href="#components">Primary</ButtonLink>
                  <ButtonLink href="#components" variant="secondary">
                    Secondary
                  </ButtonLink>
                  <ButtonLink href="#components" variant="ghost">
                    Ghost
                  </ButtonLink>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  Badge
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Badge>Neutral</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  Card
                </h3>
                <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {cardDemos.map((demo) => (
                    <Card key={demo.title}>
                      <h4 className="font-semibold">{demo.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {demo.description}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Features */}
        <Section id="features">
          <Container className="py-16 sm:py-24">
            <SectionHeading
              title="What's included"
              description="The essentials you need to start building, nothing more."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* About */}
        <Section id="about">
          <Container className="py-16 sm:py-24">
            <SectionHeading
              title="About the library"
              description="src/lib is deliberately standalone: components import only React and each other, use plain Tailwind utilities for styling, and keep state local — so a folder copy is all a project needs."
            />
          </Container>
        </Section>

        {/* Contact */}
        <Section id="contact">
          <Container className="py-16 sm:py-24">
            <SectionHeading
              align="center"
              title="Get in touch"
              description="Have a question about the library? Drop us a line."
            />
            <div className="mt-8 text-center">
              <ButtonLink href="mailto:hello@example.com">
                hello@example.com
              </ButtonLink>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default App
