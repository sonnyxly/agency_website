import Reveal from './ui/Reveal'
import { process } from '../data/content'

export default function Process() {
  return (
    <section
      id="process"
      className="border-t border-line bg-ink-soft py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-faint">
            <span className="h-px w-10 bg-clay" />
            {process.eyebrow}
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl">
            {process.heading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <Reveal
              key={step.number}
              delay={0.1 * i}
              className="group flex h-full flex-col bg-ink-soft p-8 transition-colors hover:bg-surface"
            >
              <span className="font-serif text-5xl font-semibold text-faint transition-colors group-hover:text-clay">
                {step.number}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-cream">
                {step.title}
              </h3>
              <p className="mt-1 text-sm font-medium uppercase tracking-[0.15em] text-clay">
                {step.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
