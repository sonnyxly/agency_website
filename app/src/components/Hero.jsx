import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { hero } from '../data/content'

export default function Hero() {
  const reduce = useReducedMotion()

  // Hiệu ứng xuất hiện lần lượt (stagger) khi tải trang
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  }
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Lớp nền: vầng sáng ấm + ô vuông accent đất nung trang trí */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[-10%] h-[480px] w-[480px] rounded-full bg-clay/10 blur-[120px]" />
        <motion.div
          aria-hidden="true"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="absolute right-8 top-32 hidden h-24 w-24 rounded-md bg-clay/90 lg:block xl:right-24 xl:h-32 xl:w-32"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-6xl px-6 lg:px-8"
      >
        <motion.p
          variants={item}
          className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-faint"
        >
          <span className="h-px w-10 bg-clay" />
          {hero.eyebrow}
        </motion.p>

        <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-6xl lg:text-7xl xl:text-8xl">
          {hero.titleLines.map((line, i) => (
            <motion.span key={i} variants={item} className="block">
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
        >
          {hero.description}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href={hero.ctaPrimary.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-clay px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-clay-soft"
          >
            {hero.ctaPrimary.label}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-base font-medium text-cream transition-colors hover:border-clay hover:text-clay"
          >
            {hero.ctaSecondary.label}
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
