import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const layers = [
  {
    title: 'USER',
    subtitle: 'The experience',
    desc: 'Interfaces that feel fast, clear, and intentional.',
  },
  {
    title: 'REACT / NEXT.JS',
    subtitle: 'Frontend',
    desc: 'Building responsive and interactive interfaces.',
  },
  {
    title: 'NODE.JS / EXPRESS',
    subtitle: 'Backend',
    desc: 'Building APIs, business logic, and server-side applications.',
  },
  {
    title: 'REST API',
    subtitle: 'Contract',
    desc: 'Clean, predictable communication between layers.',
  },
  {
    title: 'POSTGRESQL / MONGODB',
    subtitle: 'Database',
    desc: 'Designing and managing structured and NoSQL data.',
  },
]

export default function FullStack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="fullstack" className="section-padding relative" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            Across the Stack
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            FULL-STACK CAPABILITY
          </h2>
          <p className="mt-4 text-muted max-w-lg mx-auto text-sm">
            I work end-to-end — from the interface users touch to the data that powers it.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/40 via-accent-purple/30 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-6 md:space-y-0">
            {layers.map((layer, i) => (
              <motion.div
                key={layer.title}
                className={`relative flex flex-col md:flex-row items-center gap-4 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.6 }}
              >
                <div
                  className={`w-full md:w-[42%] glass rounded-2xl p-5 md:p-6 ${
                    i % 2 === 0 ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'
                  }`}
                >
                  <p className="text-[11px] font-mono tracking-widest uppercase text-accent-cyan mb-1">
                    {layer.subtitle}
                  </p>
                  <h3 className="font-display font-bold text-lg mb-2">{layer.title}</h3>
                  <p className="text-sm text-muted">{layer.desc}</p>
                </div>

                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent-cyan border-4 border-background z-10 shadow-[0_0_12px_rgba(34,211,238,0.5)]" />

                <div className="hidden md:block w-[42%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
