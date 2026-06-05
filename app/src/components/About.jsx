import Reveal from './ui/Reveal'
import { about, team } from '../data/content'

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Lời giới thiệu */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-faint">
              <span className="h-px w-10 bg-clay" />
              {about.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl">
              {about.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-muted">
              {about.description}
            </p>
          </Reveal>
        </div>

        {/* Lưới chân dung đội ngũ */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={0.1 * i}>
              <figure className="group">
                <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <img
                    src={member.image}
                    alt={`Chân dung ${member.name}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-5 flex items-baseline justify-between border-b border-line pb-4">
                  <span className="font-serif text-xl font-semibold text-cream">
                    {member.name}
                  </span>
                  <span className="text-sm text-faint">{member.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
