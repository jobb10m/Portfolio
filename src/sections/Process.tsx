import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Understand the problem and requirements. Clarify goals, constraints, and success criteria before writing a single line of code.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Plan the architecture and user experience. Map data flows, define interfaces, and sketch the structure of the system.',
  },
  {
    num: '03',
    title: 'Develop',
    desc: 'Build the frontend, backend, APIs, and database. Iterate in focused slices while keeping the codebase clean and testable.',
  },
  {
    num: '04',
    title: 'Test',
    desc: 'Debug, test, and improve reliability. Catch edge cases early and ensure the application behaves as expected.',
  },
  {
    num: '05',
    title: 'Deploy',
    desc: 'Prepare the application for production. Optimize, configure environments, and ship with confidence.',
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            My Approach
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            HOW I BUILD
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="glass rounded-2xl p-5 relative group hover:border-accent-cyan/25 transition-all duration-300"
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <span className="font-mono text-3xl font-bold text-white/10 group-hover:text-accent-cyan/20 transition-colors absolute top-4 right-4">
                {step.num}
              </span>
              <p className="font-mono text-xs text-accent-cyan tracking-widest mb-3">
                {step.num}
              </p>
              <h3 className="font-display font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
