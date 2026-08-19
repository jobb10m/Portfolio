import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const journey = [
  { label: 'Computer Science', desc: 'Addis Ababa University' },
  { label: 'Software Development', desc: 'Core programming & systems' },
  { label: 'Full-Stack Development', desc: 'Frontend + Backend + Data' },
  { label: 'Real-World Applications', desc: 'Building complete products' },
]

const cards = [
  {
    title: 'Computer Science Graduate',
    desc: 'BSc from Addis Ababa University with strong foundations in algorithms, data structures, and software engineering.',
  },
  {
    title: 'Full-Stack Development',
    desc: 'Comfortable working across the entire stack — from polished interfaces to robust APIs and databases.',
  },
  {
    title: 'Multiple Software Projects',
    desc: 'Hands-on experience building full applications including farm and pharmaceutical management systems.',
  },
  {
    title: 'Frontend + Backend + Database',
    desc: 'End-to-end ownership: React/Next.js UIs, Node.js services, and both SQL & NoSQL data layers.',
  },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            Who I Am
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            ABOUT ME
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-lg text-soft leading-relaxed mb-6">
              I&apos;m <span className="text-white font-medium">Eyob Tigistu</span>, a Computer
              Science graduate from{' '}
              <span className="text-accent-cyan">Addis Ababa University (AAU)</span> and a
              Full-Stack Developer passionate about building modern web applications, backend
              systems, databases, and interactive digital experiences.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              I work across the frontend, backend, databases, APIs, and development tools —
              enabling me to take ideas from the user interface all the way through the server
              and data layer. I care about clean architecture, thoughtful UX, and shipping
              software that actually works in the real world.
            </p>

            {/* Journey timeline */}
            <div className="space-y-0">
              <p className="text-sm font-mono text-muted mb-4 tracking-wide">
                Computer Science Graduate → Full-Stack Developer → Problem Solver
              </p>
              <div className="relative pl-6 border-l border-white/10 space-y-6">
                {journey.map((step, i) => (
                  <motion.div
                    key={step.label}
                    className="relative"
                    initial={{ opacity: 0, x: -15 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-accent-cyan/80 border-2 border-background" />
                    <p className="text-white font-medium text-sm">{step.label}</p>
                    <p className="text-muted text-xs mt-0.5">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                className="glass rounded-2xl p-5 hover:border-accent-cyan/20 transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 flex items-center justify-center mb-3 group-hover:bg-accent-cyan/20 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                </div>
                <h3 className="font-semibold text-sm text-white mb-2">{card.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
