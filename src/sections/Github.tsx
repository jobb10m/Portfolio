import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const practices = [
  { title: 'Version Control', desc: 'Every change tracked with meaningful commits.' },
  { title: 'Branching', desc: 'Isolated feature work and clean integration.' },
  { title: 'Commits', desc: 'Clear, atomic history that tells a story.' },
  { title: 'Collaboration', desc: 'Code reviews and shared ownership of quality.' },
  { title: 'Repository Management', desc: 'Organized projects with clear structure and docs.' },
]

export default function Github() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            Clean Development
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            GIT & GITHUB
          </h2>
          <p className="text-muted max-w-xl mx-auto text-sm">
            I treat version control as a first-class part of the craft — not an afterthought.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {practices.map((p, i) => (
            <motion.div
              key={p.title}
              className="glass rounded-2xl p-5 hover:border-accent-cyan/20 transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <h3 className="font-semibold text-sm mb-1.5">{p.title}</h3>
              <p className="text-xs text-muted">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <a
            href="https://github.com/jobb10m"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-sm font-medium hover:border-accent-cyan/40 hover:bg-white/5 transition-all"
            data-cursor
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View GitHub Profile
          </a>
          <p className="mt-3 text-xs text-muted/60"></p>
        </motion.div>
      </div>
    </section>
  )
}
