import { useState, useEffect, Suspense, lazy } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import FullStack from './sections/FullStack'
import Process from './sections/Process'
import Github from './sections/Github'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'

function App() {
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const timer = setTimeout(() => setLoading(false), 2200)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-background text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!isMobile && <CustomCursor />}

      <Navbar />

      <main>
        <Hero isMobile={isMobile} />
        <About />
        <Skills isMobile={isMobile} />
        <Projects />
        <FullStack />
        <Process />
        <Github />
        <Contact isMobile={isMobile} />
      </main>

      <Footer />
    </div>
  )
}

export default App
