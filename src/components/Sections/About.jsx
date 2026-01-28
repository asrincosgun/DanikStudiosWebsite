import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { number: '50+', label: 'Team Members' },
  { number: '12', label: 'Games Released' },
  { number: '5M+', label: 'Players Worldwide' },
  { number: '8', label: 'Years of Excellence' },
]

const About = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const textRef = useRef(null)
  const statsRef = useRef(null)
  const missionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Split text animation - reveal line by line
      const textLines = textRef.current.querySelectorAll('.text-line')
      textLines.forEach((line, index) => {
        gsap.fromTo(
          line,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: line,
              start: 'top 85%',
              end: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Stats counter animation
      const statItems = statsRef.current.querySelectorAll('.stat-item')
      statItems.forEach((stat, index) => {
        gsap.fromTo(
          stat,
          { y: 60, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: index * 0.15,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Mission statement animation
      gsap.fromTo(
        missionRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: missionRef.current,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Parallax effect for decorative elements
      gsap.to('.about-decoration', {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about-decoration about-decoration-1"></div>
      <div className="about-decoration about-decoration-2"></div>

      <div className="about-container">
        <div className="about-header" ref={headerRef}>
          <span className="section-label">About Us</span>
          <h2 className="section-title">Our Story</h2>
        </div>

        <div className="about-content">
          <div className="about-text" ref={textRef}>
            <p className="text-line">
              Founded in 2017, Danik Studios began as a small team of passionate
              game developers with a shared vision: to create games that leave
              lasting impressions.
            </p>
            <p className="text-line">
              What started as a dream in a small office has grown into a thriving
              studio with talented artists, engineers, and storytellers from
              around the world.
            </p>
            <p className="text-line">
              We believe that great games are born from the intersection of
              cutting-edge technology and timeless storytelling. Every project
              we undertake is a labor of love.
            </p>
          </div>

          <div className="about-stats" ref={statsRef}>
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-mission" ref={missionRef}>
          <div className="mission-content">
            <h3 className="mission-title">Our Mission</h3>
            <p className="mission-text">
              "To push the boundaries of interactive entertainment and deliver
              experiences that inspire, challenge, and bring joy to players
              everywhere."
            </p>
            <div className="mission-signature">
              <span className="signature-name">The Danik Studios Team</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
