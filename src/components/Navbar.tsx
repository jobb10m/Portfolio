import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#fullstack' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = links.map((l) => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY + 120 >= el.offsetTop) {
          setActive(links[i].name)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href: string, name: string) => {
    setOpen(false)
    setActive(name)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass-strong rounded-2xl mx-4 md:mx-8 py-3 px-6 shadow-lg shadow-black/20'
              : ''
          }`}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleClick('#home', 'Home')
            }}
            className="font-display font-bold text-lg tracking-tight group"
            data-cursor
          >
            <span className="text-gradient">Eyob</span>
            <span className="text-white/80 group-hover:text-white transition-colors"> Tigistu</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <button
                key={link.name}
                onClick={() => handleClick(link.href, link.name)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === link.name ? 'text-white' : 'text-muted hover:text-white'
                }`}
                data-cursor
              >
                {link.name}
                {active === link.name && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            data-cursor
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                className="block w-6 h-[2px] bg-white origin-center"
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="block w-6 h-[2px] bg-white"
                animate={open ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.span
                className="block w-6 h-[2px] bg-white origin-center"
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              />
            </div>
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/95 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="absolute top-24 left-6 right-6 glass-strong rounded-2xl p-6 flex flex-col gap-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {links.map((link, i) => (
                <motion.button
                  key={link.name}
                  onClick={() => handleClick(link.href, link.name)}
                  className={`text-left px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                    active === link.name
                      ? 'bg-white/5 text-accent-cyan'
                      : 'text-soft hover:bg-white/5'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.name}
                </motion.button>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
