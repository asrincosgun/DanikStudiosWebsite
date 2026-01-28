import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const taglineRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance animations
      const tl = gsap.timeline({ delay: 2.2 })

      // Split title letters for animation
      const titleChars = titleRef.current.querySelectorAll('.char')
      const subtitleChars = subtitleRef.current.querySelectorAll('.char')

      tl.fromTo(
        titleChars,
        { y: 100, opacity: 0, rotateX: -90 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.05,
          ease: 'power4.out',
        }
      )
        .fromTo(
          subtitleChars,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.03,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .fromTo(
          taglineRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )

      // Scroll-triggered animations
      gsap.to(titleRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '50% top',
          scrub: 1,
        },
      })

      gsap.to(subtitleRef.current, {
        y: -80,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '40% top',
          scrub: 1,
        },
      })

      gsap.to(taglineRef.current, {
        y: -60,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '30% top',
          scrub: 1,
        },
      })

      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '20% top',
          scrub: 1,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Helper to split text into spans
  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="char" style={{ display: 'inline-block' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  }

  const handleScrollDown = () => {
    const gamesSection = document.getElementById('games')
    if (gamesSection) {
      gamesSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-content">
        <h1 className="hero-title" ref={titleRef}>
          {splitText('DANIK')}
        </h1>
        <h2 className="hero-subtitle" ref={subtitleRef}>
          {splitText('STUDIOS')}
        </h2>
        <p className="hero-tagline" ref={taglineRef}>
          Creating Immersive Gaming Experiences
        </p>
        <div className="hero-cta" ref={ctaRef}>
          <button className="cta-button primary" onClick={handleScrollDown}>
            Explore Our Games
            <span className="button-glow"></span>
          </button>
          <button className="cta-button secondary">
            Watch Trailer
          </button>
        </div>
      </div>

      <div className="scroll-indicator" ref={scrollIndicatorRef} onClick={handleScrollDown}>
        <span className="scroll-text">Scroll to Explore</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <div className="scroll-arrows">
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="hero-gradient-overlay"></div>
    </section>
  )
}

export default Hero
