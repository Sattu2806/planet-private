import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { AnimatedScene } from './AnimatedScene'
import type { AnimatedSceneHandle } from './AnimatedScene'
import { ScrollProgress } from './ScrollProgress'
import { IceIcon, WindIcon, BluePlanetIcon, RocketIcon, PlanetIcon, NeptuneIcon } from './Icons'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function App() {
  const navbarRef = useRef<HTMLElement>(null)
  const navLogoRef = useRef<HTMLDivElement>(null)
  const navLinksRef = useRef<HTMLUListElement>(null)
  const animatedSceneRef = useRef<AnimatedSceneHandle>(null)
  
  // Hero section refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null)
  const heroDescriptionRef = useRef<HTMLParagraphElement>(null)
  const heroStatsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initial navbar animation on page load
    if (navbarRef.current && navLogoRef.current && navLinksRef.current) {
      // Set initial states
      gsap.set(navbarRef.current, { y: -100, opacity: 0 })
      gsap.set(navLogoRef.current, { x: -50, opacity: 0 })
      gsap.set(navLinksRef.current.children, { y: -20, opacity: 0 })

      // Animate navbar slide down and fade in
      gsap.to(navbarRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
      })

      // Animate logo slide in
      gsap.to(navLogoRef.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
      })

      // Stagger nav links animation
      gsap.to(navLinksRef.current.children, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: 0.4,
        stagger: 0.1,
        ease: 'power2.out',
      })
    }

    // Scroll-triggered navbar background animation
    ScrollTrigger.create({
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      onEnter: () => {
        if (navbarRef.current) {
          gsap.to(navbarRef.current, {
            background: 'rgba(10, 14, 39, 0.95)',
            backdropFilter: 'blur(15px)',
            duration: 0.3,
          })
        }
      },
      onLeaveBack: () => {
        if (navbarRef.current) {
          gsap.to(navbarRef.current, {
            background: 'rgba(10, 14, 39, 0.8)',
            backdropFilter: 'blur(10px)',
            duration: 0.3,
          })
        }
      },
    })

    // Animate nav links on hover
    const navLinks = document.querySelectorAll('.nav-links a')
    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => {
        gsap.to(link, {
          scale: 1.1,
          duration: 0.3,
          ease: 'power2.out',
        })
      })

      link.addEventListener('mouseleave', () => {
        gsap.to(link, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars?.trigger === '#home') {
          trigger.kill()
        }
      })
    }
  }, [])

  // Hero section animations
  useEffect(() => {
    if (!heroTitleRef.current || !heroSubtitleRef.current || !heroDescriptionRef.current || !heroStatsRef.current) {
      return
    }

    // Set initial states
    gsap.set(heroTitleRef.current, { 
      y: 100, 
      opacity: 0, 
      scale: 0.8,
      rotationX: -90 
    })
    gsap.set(heroSubtitleRef.current, { 
      y: 50, 
      opacity: 0 
    })
    gsap.set(heroDescriptionRef.current, { 
      y: 50, 
      opacity: 0 
    })
    gsap.set(heroStatsRef.current.children, { 
      y: 30, 
      opacity: 0, 
      scale: 0.8 
    })

    // Create timeline for hero animations
    const heroTimeline = gsap.timeline({
      onComplete: () => {
        // Scale up the model when all text animations finish
        if (animatedSceneRef.current) {
          animatedSceneRef.current.scaleUpModel()
        }
      },
    })

    // Animate title with 3D rotation effect
    heroTimeline.to(heroTitleRef.current, {
      y: 0,
      opacity: 1,
      scale: 1,
      rotationX: 0,
      duration: 1.2,
      ease: 'power3.out',
    })

    // Animate subtitle
    heroTimeline.to(
      heroSubtitleRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
      },
      '-=0.6'
    )

    // Animate description
    heroTimeline.to(
      heroDescriptionRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
      },
      '-=0.4'
    )

    // Animate stats with stagger
    heroTimeline.to(
      heroStatsRef.current.children,
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)',
      },
      '-=0.3'
    )
  }, [])


  return (
    <div className="app-container">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />
      
      {/* Fixed Background Canvas */}
      <div className="canvas-container">
        <Canvas>
          <AnimatedScene ref={animatedSceneRef} />
        </Canvas>
      </div>

      {/* Animated Nebula Effects */}
      <div className="nebula-effects">
        <div className="nebula nebula-1"></div>
        <div className="nebula nebula-2"></div>
        <div className="nebula nebula-3"></div>
      </div>

      {/* Navbar */}
      <nav ref={navbarRef} className="navbar">
        <div className="nav-container">
          <div ref={navLogoRef} className="nav-logo">NEPTUNE</div>
          <ul ref={navLinksRef} className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#facts">Facts</a></li>
            <li><a href="#moons">Moons</a></li>
            <li><a href="#exploration">Exploration</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="floating-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}></div>
          ))}
        </div>
        <div className="hero-content">
          <h1 ref={heroTitleRef} className="hero-title">NEPTUNE</h1>
          <p ref={heroSubtitleRef} className="hero-subtitle">The Blue Giant of the Outer Solar System</p>
          <p ref={heroDescriptionRef} className="hero-description">
            The eighth and most distant planet from the Sun, Neptune is a stunning ice giant 
            characterized by its deep blue appearance and extreme weather conditions.
          </p>
          <div ref={heroStatsRef} className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">4.5B</div>
              <div className="hero-stat-label">km from Sun</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">165</div>
              <div className="hero-stat-label">Earth Years</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">14</div>
              <div className="hero-stat-label">Moons</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="section-container">
          <h2 className="section-title">About Neptune</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Neptune, discovered in 1846, is the fourth-largest planet by diameter and the 
                third-most-massive planet in our solar system. This vibrant blue color comes from 
                methane in its atmosphere, which absorbs red light and reflects blue wavelengths.
              </p>
              <p>
                As an ice giant, Neptune is composed primarily of water, methane, and ammonia ices, 
                with a small rocky core. The planet's atmosphere is primarily hydrogen and helium, 
                with traces of methane that give it its distinctive blue appearance.
              </p>
              <p>
                Neptune has the fastest winds in the solar system, reaching speeds of up to 2,100 km/h 
                (1,300 mph). These supersonic winds are driven by the planet's internal heat and the 
                extreme pressure differences in its atmosphere.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <IceIcon />
                </div>
                <h3>Ice Giant</h3>
                <p>Composed of water, methane, and ammonia ices</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <WindIcon />
                </div>
                <h3>Extreme Winds</h3>
                <p>Fastest winds in the solar system</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <BluePlanetIcon />
                </div>
                <h3>Deep Blue</h3>
                <p>Methane gives it its distinctive color</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Section */}
      <section id="facts" className="section section-dark">
        <div className="section-container">
          <h2 className="section-title">Key Facts</h2>
          <div className="facts-grid">
            <div className="fact-card">
              <div className="fact-label">Distance from Sun</div>
              <div className="fact-value">4.5 billion km</div>
              <div className="fact-description">30.1 astronomical units</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Orbital Period</div>
              <div className="fact-value">165 Earth Years</div>
              <div className="fact-description">One Neptune year</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Day Length</div>
              <div className="fact-value">16.1 Hours</div>
              <div className="fact-description">Rotation period</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Diameter</div>
              <div className="fact-value">49,244 km</div>
              <div className="fact-description">3.9x Earth's diameter</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Mass</div>
              <div className="fact-value">17.15x Earth</div>
              <div className="fact-description">1.024 × 10²⁶ kg</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Temperature</div>
              <div className="fact-value">-214°C</div>
              <div className="fact-description">Average surface temp</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Rings</div>
              <div className="fact-value">5</div>
              <div className="fact-description">Main ring system</div>
            </div>
            <div className="fact-card">
              <div className="fact-label">Atmosphere</div>
              <div className="fact-value">H₂, He, CH₄</div>
              <div className="fact-description">Primary components</div>
            </div>
          </div>
        </div>
      </section>

      {/* Moons Section */}
      <section id="moons" className="section">
        <div className="section-container">
          <h2 className="section-title">Neptune's Moons</h2>
          <p className="section-intro">
            Neptune has 14 known moons, with Triton being the largest and most significant. 
            Discovered just 17 days after Neptune itself, Triton is unique among large moons 
            as it orbits in a retrograde direction.
          </p>
          <div className="moons-grid">
            <div className="moon-card">
              <h3>Triton</h3>
              <div className="moon-details">
                <div className="moon-detail">
                  <span className="moon-label">Diameter:</span>
                  <span className="moon-value">2,707 km</span>
                </div>
                <div className="moon-detail">
                  <span className="moon-label">Orbital Period:</span>
                  <span className="moon-value">5.9 days</span>
                </div>
                <p className="moon-description">
                  The largest moon of Neptune, Triton is geologically active with nitrogen geysers 
                  and a thin nitrogen atmosphere. It's the only large moon with a retrograde orbit.
                </p>
              </div>
            </div>
            <div className="moon-card">
              <h3>Proteus</h3>
              <div className="moon-details">
                <div className="moon-detail">
                  <span className="moon-label">Diameter:</span>
                  <span className="moon-value">420 km</span>
                </div>
                <div className="moon-detail">
                  <span className="moon-label">Orbital Period:</span>
                  <span className="moon-value">1.1 days</span>
                </div>
                <p className="moon-description">
                  The second-largest moon, Proteus is irregularly shaped and heavily cratered. 
                  It's one of the darkest objects in the solar system.
                </p>
              </div>
            </div>
            <div className="moon-card">
              <h3>Nereid</h3>
              <div className="moon-details">
                <div className="moon-detail">
                  <span className="moon-label">Diameter:</span>
                  <span className="moon-value">340 km</span>
                </div>
                <div className="moon-detail">
                  <span className="moon-label">Orbital Period:</span>
                  <span className="moon-value">360 days</span>
                </div>
                <p className="moon-description">
                  Nereid has one of the most eccentric orbits of any moon in the solar system, 
                  ranging from 1.4 to 9.7 million km from Neptune.
                </p>
              </div>
            </div>
            <div className="moon-card">
              <h3>Other Moons</h3>
              <div className="moon-details">
                <p className="moon-description">
                  Neptune's other moons include Larissa, Galatea, Despina, Thalassa, Naiad, 
                  Halimede, Sao, Laomedeia, Psamathe, Neso, Hippocamp, and several smaller 
                  irregular moons discovered more recently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exploration Section */}
      <section id="exploration" className="section section-dark">
        <div className="section-container">
          <h2 className="section-title">Exploration</h2>
          <div className="exploration-content">
            <div className="exploration-timeline">
              <div className="timeline-item">
                <div className="timeline-year">1846</div>
                <div className="timeline-content">
                  <h3>Discovery</h3>
                  <p>
                    Neptune was discovered by German astronomer Johann Gottfried Galle based on 
                    mathematical predictions by Urbain Le Verrier. It was the first planet found 
                    through mathematical prediction rather than observation.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">1989</div>
                <div className="timeline-content">
                  <h3>Voyager 2 Flyby</h3>
                  <p>
                    NASA's Voyager 2 spacecraft made the only close flyby of Neptune, passing 
                    within 4,950 km of the planet's north pole. It discovered Neptune's rings, 
                    six new moons, and confirmed the existence of the Great Dark Spot.
        </p>
      </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">Future</div>
                <div className="timeline-content">
                  <h3>Future Missions</h3>
                  <p>
                    Several mission concepts have been proposed to return to Neptune, including 
                    orbiters and atmospheric probes. The extreme distance makes such missions 
                    challenging but scientifically valuable for understanding ice giants.
                  </p>
                </div>
              </div>
            </div>
            <div className="exploration-facts">
              <div className="exploration-fact">
                <div className="exploration-fact-number">1</div>
                <div className="exploration-fact-text">Spacecraft Visit</div>
              </div>
              <div className="exploration-fact">
                <div className="exploration-fact-number">12</div>
                <div className="exploration-fact-text">Years to Reach</div>
              </div>
              <div className="exploration-fact">
                <div className="exploration-fact-number">4,950</div>
                <div className="exploration-fact-text">km Closest Approach</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Journey Section */}
      <section id="journey" className="section">
        <div className="section-container">
          <h2 className="section-title">Journey to Neptune</h2>
          <div className="journey-timeline">
            <div className="journey-step">
              <div className="journey-icon">
                <RocketIcon />
              </div>
              <div className="journey-content">
                <h3>Launch from Earth</h3>
                <p>Distance: 0 km</p>
                <p>Time: 0 years</p>
              </div>
            </div>
            <div className="journey-line"></div>
            <div className="journey-step">
              <div className="journey-icon">
                <PlanetIcon />
              </div>
              <div className="journey-content">
                <h3>Pass Jupiter</h3>
                <p>Distance: 778 million km</p>
                <p>Time: ~1.5 years</p>
              </div>
            </div>
            <div className="journey-line"></div>
            <div className="journey-step">
              <div className="journey-icon">
                <PlanetIcon />
              </div>
              <div className="journey-content">
                <h3>Pass Saturn</h3>
                <p>Distance: 1.4 billion km</p>
                <p>Time: ~3 years</p>
              </div>
            </div>
            <div className="journey-line"></div>
            <div className="journey-step">
              <div className="journey-icon">
                <NeptuneIcon />
              </div>
              <div className="journey-content">
                <h3>Arrive at Neptune</h3>
                <p>Distance: 4.5 billion km</p>
                <p>Time: ~12 years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>NEPTUNE</h3>
              <p>The Blue Giant</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#facts">Facts</a></li>
                <li><a href="#moons">Moons</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Resources</h4>
              <ul>
                <li><a href="#exploration">Exploration</a></li>
                <li>NASA</li>
                <li>ESA</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Neptune Exploration. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
