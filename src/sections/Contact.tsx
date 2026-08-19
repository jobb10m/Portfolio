import { motion, useInView } from 'framer-motion'
import { useRef, useState, FormEvent } from 'react'
import { Suspense, lazy } from 'react'

const ContactScene = lazy(() => import('../components/ContactScene'))

interface ContactProps {
  isMobile: boolean
}

export default function Contact({ isMobile }: ContactProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Placeholder — wire to your form backend or email service
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={ref}>
      {!isMobile && (
        <Suspense fallback={null}>
          <ContactScene />
        </Suspense>
      )}

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            LET&apos;S BUILD SOMETHING
          </h2>
          <p className="text-muted max-w-md mx-auto">
            Have an idea, project, or opportunity? Let&apos;s turn it into something great.
          </p>
        </motion.div>

        <motion.div
          className="glass rounded-3xl p-8 md:p-10"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {submitted ? (
            <div className="text-center py-8">
              <p className="text-accent-cyan font-medium text-lg mb-2">Message ready</p>
              <p className="text-muted text-sm">
                This is a placeholder form. Connect it to your email service or backend to receive messages.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono tracking-wider text-muted mb-2">
                    NAME
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent-cyan/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono tracking-wider text-muted mb-2">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent-cyan/50 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-mono tracking-wider text-muted mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent-cyan/50 transition-colors resize-none"
                  placeholder="Tell me about your project or idea..."
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue text-background font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all"
                data-cursor
              >
                Send Message
              </button>
            </form>
          )}

          <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
            <a
              href="mailto:eyob55el@gmail.com"
              className="text-muted hover:text-accent-cyan transition-colors"
              data-cursor
            >
              eyob55el@gmail.com
            </a>
            <span className="hidden sm:block text-white/20">·</span>
            <a
              href="https://github.com/jobb10m"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent-cyan transition-colors"
              data-cursor
            >
              GitHub
            </a>
          </div>
          <p className="mt-4 text-center text-xs text-muted/50">
            
          </p>
        </motion.div>
      </div>
    </section>
  )
}
