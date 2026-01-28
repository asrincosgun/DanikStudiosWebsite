import { useEffect, useState, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

import Navbar from './components/Layout/Navbar'
import Hero from './components/Sections/Hero'
import Games from './components/Sections/Games'
import About from './components/Sections/About'
import Contact from './components/Sections/Contact'
import Footer from './components/Layout/Footer'
import Scene from './components/Three/Scene'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const lenisRef = useRef(null)

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', (e) => {
      ScrollTrigger.update()
      // Update scroll progress
      const progress = e.progress || 0
      setScrollProgress(progress)
    })

    // Animation frame loop
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Simulate loading
    const loadTimer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => {
      lenis.destroy()
      clearTimeout(loadTimer)
    }
  }, [])

  return (
    <div className="app">
      {/* Loading Screen */}
      <div className={`loading-screen ${!isLoading ? 'hidden' : ''}`}>
        <div className="loading-content">
          <div className="loading-logo">DANIK STUDIOS</div>
          <div className="loading-bar-container">
            <div className="loading-bar"></div>
          </div>
          <div className="loading-text">Loading Experience</div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div className="scroll-progress">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* 3D Scene */}
      <Scene scrollProgress={scrollProgress} />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <Games />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
