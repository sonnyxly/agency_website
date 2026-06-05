import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import { projects } from '../data/content'

// Thẻ dự án dùng chung cho cả dự án nổi bật lẫn dự án phụ
function ProjectCard({ project, featured = false, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className={featured ? 'lg:col-span-2' : ''}
    >
      <a
        href="#contact"
        className="group relative block overflow-hidden rounded-2xl border border-line bg-surface"
      >
        {/* Ảnh + hiệu ứng phóng to khi rê chuột */}
        <div
          className={`overflow-hidden ${featured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
        >
          <motion.img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />
        </div>

        {/* Nội dung đè lên ảnh */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-8">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-clay">
              {project.category}
            </p>
            <h3
              className={`font-serif font-semibold text-cream ${
                featured ? 'text-3xl lg:text-4xl' : 'text-2xl'
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-2 max-w-md translate-y-1 text-sm text-muted opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {project.description}
            </p>
          </div>
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line-strong text-cream transition-colors group-hover:border-clay group-hover:bg-clay group-hover:text-ink">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </a>
    </Reveal>
  )
}

export default function Portfolio() {
  const [featured, ...rest] = projects

  return (
    <section id="portfolio" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-faint">
            <span className="h-px w-10 bg-clay" />
            Dự án
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl">
            Những gì chúng tôi đã làm
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ProjectCard project={featured} featured />
          {rest.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={0.1 * (i + 1)} />
          ))}
        </div>
      </div>
    </section>
  )
}
