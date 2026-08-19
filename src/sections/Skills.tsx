import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const categories = [
  {
    name: 'Languages',
    items: [
      { name: 'Java', desc: 'Object-oriented systems & backend logic' },
      { name: 'JavaScript', desc: 'Modern ES6+ for frontend & Node' },
      { name: 'Python', desc: 'Scripts, backends & data work' },
      { name: 'SQL', desc: 'Relational queries & schema design' },
      { name: 'HTML', desc: 'Semantic, accessible markup' },
      { name: 'CSS', desc: 'Layouts, animations & responsive design' },
    ],
  },
  {
    name: 'Frontend',
    items: [
      { name: 'React', desc: 'Component-driven UIs' },
      { name: 'Next.js', desc: 'Full-stack React framework' },
      { name: 'React Native', desc: 'Cross-platform mobile' },
      { name: 'Tailwind CSS', desc: 'Utility-first styling' },
      { name: 'HTML5 / CSS3', desc: 'Modern web standards' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'Node.js', desc: 'Server-side JavaScript runtime' },
      { name: 'Express.js', desc: 'Fast, minimal web framework' },
      { name: 'REST APIs', desc: 'Clean, predictable interfaces' },
    ],
  },
  {
    name: 'Databases',
    items: [
      { name: 'PostgreSQL', desc: 'Robust relational database' },
      { name: 'MongoDB', desc: 'Flexible document store' },
    ],
  },
  {
    name: 'Tools',
    items: [
      { name: 'Git & GitHub', desc: 'Version control & collaboration' },
      { name: 'VS Code', desc: 'Primary development environment' },
      { name: 'Linux / Bash', desc: 'Shell scripting & servers' },
    ],
  },
  {
    name: 'Practices',
    items: [
      { name: 'Full-Stack Dev', desc: 'End-to-end application ownership' },
      { name: 'API Design', desc: 'Reliable service contracts' },
      { name: 'Database Design', desc: 'Schemas that scale' },
      { name: 'Auth', desc: 'Secure user sessions' },
      { name: 'Responsive Design', desc: 'Works on every screen' },
      { name: 'Architecture', desc: 'Maintainable system structure' },
    ],
  },
]

interface SkillsProps {
  isMobile: boolean
}

export default function Skills({ isMobile }: SkillsProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState<string | null>(null)

  return (
    <section id="skills" className="section-padding relative bg-grid" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            What I Work With
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            TECH STACK
          </h2>
          <p className="mt-4 text-muted max-w-xl mx-auto text-sm">
            Technologies I use to design, build, and ship complete applications.
          </p>
        </motion.div>

        {/* Central core visual */}
        <motion.div
          className="flex justify-center mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-accent-cyan/20 animate-pulse-slow" />
            <div className="absolute inset-3 rounded-full border border-accent-purple/15" />
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-accent-cyan/10 to-accent-purple/10 backdrop-blur-sm flex items-center justify-center">
              <span className="font-display font-bold text-sm md:text-base tracking-wider text-gradient">
                FULL STACK
              </span>
            </div>
          </div>
        </motion.div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.name}
              className="glass rounded-2xl p-6"
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + ci * 0.08 }}
            >
              <h3 className="font-mono text-xs tracking-widest uppercase text-accent-cyan mb-4">
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <button
                    key={item.name}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 border ${
                      active === item.name
                        ? 'bg-accent-cyan/15 border-accent-cyan/40 text-accent-cyan'
                        : 'bg-white/5 border-white/5 text-soft hover:border-white/15 hover:text-white'
                    }`}
                    onMouseEnter={() => setActive(item.name)}
                    onMouseLeave={() => setActive(null)}
                    data-cursor
                  >
                    {item.name}
                    {active === item.name && (
                      <motion.div
                        className="absolute left-0 right-0 -bottom-10 mx-auto w-max max-w-[200px] glass-strong rounded-lg px-3 py-2 text-[11px] text-muted z-20 pointer-events-none"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {item.desc}
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
