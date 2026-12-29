import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'

const projects = [
  {
    id: 1,
    name: 'Farm Management System',
    tag: 'Full-Stack',
    description:
      'A full-stack farm management platform designed to help manage agricultural operations and organize farm-related data efficiently.',
    longDescription:
      'This project is a complete full-stack application for managing agricultural operations. It provides a structured way to handle farm-related data through a responsive React frontend, a Node.js/Express backend API, and a PostgreSQL database. The system focuses on clean data organization, management dashboards, and practical CRUD workflows for farm information.',
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Farm and agricultural data management',
      'Database-driven records with PostgreSQL',
      'Management dashboards and UI for farm information',
      'Backend REST API with Express.js',
      'Responsive frontend built with React',
    ],
    github: '#',
    demo: null,
    accent: 'from-emerald-500/20 to-cyan-500/10',
  },
  {
    id: 2,
    name: 'Pharmaceutical Management System',
    tag: 'Academic Project',
    description:
      'A university project developed to manage pharmaceutical-related information and records using a Python backend and MongoDB database.',
    longDescription:
      'Developed as an academic project at Addis Ababa University, this system focuses on organizing pharmaceutical records. It uses Python for application logic and MongoDB for flexible document storage. The emphasis is on solid CRUD operations, clear data modeling, and reliable backend/application structure.',
    tech: ['Python', 'MongoDB'],
    features: [
      'Pharmaceutical records management',
      'MongoDB document storage & queries',
      'CRUD operations for data organization',
      'Backend / application logic in Python',
      'Clear focus on data integrity and structure',
    ],
    github: '#',
    demo: null,
    accent: 'from-violet-500/20 to-purple-500/10',
  },
  {
    id: 3,
    name: 'Procurement System',
    tag: 'Full-Stack',
    description:
      'A full-stack web application that manages a company’s purchasing and stock from request to delivery — covering procurement, material requests, inventory and warehouses, goods receiving and returns, and delivery inspection.',
    longDescription:
      'A full-stack procurement management system built to run a company’s purchasing and stock operations from request to delivery. The React and Material UI frontend is backed by a Node.js/Express API and a PostgreSQL database managed with Drizzle ORM. Beyond procurement, it handles material requests, inventory and warehouse management, goods receiving and returns, and delivery inspection in one connected workflow.',
    tech: ['React', 'Material UI', 'Node.js', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
    features: [
      'End-to-end procurement workflow from request to delivery',
      'Material request management',
      'Inventory and warehouse management',
      'Goods receiving and returns tracking',
      'Delivery inspection records',
    ],
    github: '#',
    demo: null,
    accent: 'from-indigo-500/20 to-blue-500/10',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            SELECTED PROJECTS
          </h2>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className="group relative glass rounded-3xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.15, duration: 0.7 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(project)}
              data-cursor
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative p-8 md:p-10 grid md:grid-cols-[1fr,auto] gap-8 items-start">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase bg-white/5 border border-white/10 text-accent-cyan">
                      {project.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-3 group-hover:text-accent-cyan transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/5 text-soft group-hover:border-accent-cyan/20 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1.5 text-sm text-muted">
                    {project.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="text-accent-cyan mt-1">▹</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 md:items-end">
                  <span className="text-xs font-mono text-muted tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                    View details →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="relative glass-strong rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 md:p-10"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-muted hover:text-white transition-colors"
                data-cursor
              >
                ✕
              </button>

              <span className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase bg-white/5 border border-white/10 text-accent-cyan">
                {selected.tag}
              </span>
              <h3 className="font-display text-3xl font-bold mt-4 mb-4">{selected.name}</h3>
              <p className="text-muted leading-relaxed mb-6">{selected.longDescription}</p>

              <h4 className="text-sm font-semibold text-white mb-3">Key Features</h4>
              <ul className="space-y-2 mb-8">
                {selected.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-soft">
                    <span className="text-accent-cyan mt-0.5">▹</span>
                    {f}
                  </li>
                ))}
              </ul>

              <h4 className="text-sm font-semibold text-white mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg text-xs bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={selected.github}
                  className="px-5 py-2.5 rounded-full border border-white/15 text-sm font-medium hover:border-accent-cyan/40 hover:bg-white/5 transition-all"
                  data-cursor
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub
                </a>
                {selected.demo && (
                  <a
                    href={selected.demo}
                    className="px-5 py-2.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue text-background text-sm font-semibold"
                    data-cursor
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
