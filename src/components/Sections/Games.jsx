import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Games.css'

gsap.registerPlugin(ScrollTrigger)

const gamesData = [
  {
    id: 1,
    title: 'NEBULA DRIFT',
    genre: 'Space Exploration RPG',
    description: 'Explore a procedurally generated universe with billions of planets. Build your fleet, trade resources, and uncover the mysteries of ancient civilizations.',
    platforms: ['PC', 'PS5', 'Xbox'],
    status: 'Coming 2025',
    color: '#6B21A8',
  },
  {
    id: 2,
    title: 'SHADOW PROTOCOL',
    genre: 'Tactical Stealth Action',
    description: 'Lead an elite squad of operatives through 30+ missions. Every decision matters in this gripping narrative of espionage and betrayal.',
    platforms: ['PC', 'PS5', 'Xbox', 'Switch'],
    status: 'Available Now',
    color: '#22D3EE',
  },
  {
    id: 3,
    title: 'ETERNAL SIEGE',
    genre: 'Medieval Strategy',
    description: 'Command armies of thousands in epic real-time battles. Forge alliances, siege castles, and claim your throne in a war-torn realm.',
    platforms: ['PC'],
    status: 'Early Access',
    color: '#9333EA',
  },
  {
    id: 4,
    title: 'VOID RUNNER',
    genre: 'Cyberpunk Parkour',
    description: 'Race through neon-lit megacities at breakneck speeds. Master the art of movement in this adrenaline-fueled action experience.',
    platforms: ['PC', 'PS5', 'Xbox'],
    status: 'In Development',
    color: '#3B82F6',
  },
]

const Games = () => {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const cardsContainerRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Horizontal scroll animation
      const cards = cardsContainerRef.current.querySelectorAll('.game-card')
      const totalWidth = cardsContainerRef.current.scrollWidth - window.innerWidth

      gsap.to(cardsContainerRef.current, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })

      // Individual card animations
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            rotateY: -15,
            opacity: 0.5,
            scale: 0.9,
          },
          {
            rotateY: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              containerAnimation: gsap.to(cardsContainerRef.current, {
                x: -totalWidth,
                scrollTrigger: {
                  trigger: triggerRef.current,
                  start: 'top top',
                  end: () => `+=${totalWidth}`,
                  scrub: 1,
                },
              }),
              start: 'left 80%',
              end: 'left 20%',
              scrub: 1,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="games" className="games" ref={sectionRef}>
      <div className="games-header" ref={headerRef}>
        <span className="section-label">Portfolio</span>
        <h2 className="section-title">Our Games</h2>
        <p className="section-description">
          Crafting unforgettable experiences across multiple genres
        </p>
      </div>

      <div className="games-scroll-container" ref={triggerRef}>
        <div className="games-cards" ref={cardsContainerRef}>
          {gamesData.map((game, index) => (
            <article
              key={game.id}
              className="game-card"
              style={{ '--card-color': game.color }}
            >
              <div className="card-image">
                <div className="card-image-placeholder">
                  <span className="card-number">0{index + 1}</span>
                </div>
                <div className="card-overlay"></div>
              </div>

              <div className="card-content">
                <div className="card-meta">
                  <span className="card-genre">{game.genre}</span>
                  <span className="card-status">{game.status}</span>
                </div>

                <h3 className="card-title">{game.title}</h3>
                <p className="card-description">{game.description}</p>

                <div className="card-platforms">
                  {game.platforms.map((platform) => (
                    <span key={platform} className="platform-tag">
                      {platform}
                    </span>
                  ))}
                </div>

                <button className="card-button">
                  Learn More
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              <div className="card-glow" style={{ background: game.color }}></div>
            </article>
          ))}
        </div>
      </div>

      <div className="games-scroll-hint">
        <span>Keep scrolling</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Games
