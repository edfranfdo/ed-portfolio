import { useEffect, useState } from 'react'
import { FaTerminal, FaChevronDown } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './Hero.css'

const typingLines = [
  '> LOGON EDWARD.FERNANDO',
  '> ROLE: Lead Mainframe Developer',
  '> SYSTEM: IBM Z/OS | COBOL | DB2 | JCL | CICS',
  '> CLIENT: JP Morgan Chase Bank',
  '> STATUS: Ready for new challenges_',
]

function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= typingLines.length) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="hero-section">
      <div className="hero-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-circuit-lines" />

      <div className="container hero-layout">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-greeting">Hello, I'm</div>
          <h1 className="hero-name">
            Edward Francis
            <span className="hero-name-line2">Michael Fernando</span>
          </h1>
          <div className="hero-title-bar">
            <span className="title-line" />
            <span className="hero-role">Lead Mainframe Developer</span>
          </div>
          <p className="hero-tagline">
            Architecting mission-critical enterprise systems on IBM Z/OS for
            Fortune 500 companies. 13+ years turning complex business logic into
            rock-solid COBOL, DB2 & JCL solutions.
          </p>
          <div className="hero-cta">
            <a href="#experience" className="btn-primary">My Journey</a>
            <a href="#contact" className="btn-glass">Let's Talk</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="terminal-window">
            <div className="terminal-bar">
              <span className="terminal-dot red" />
              <span className="terminal-dot yellow" />
              <span className="terminal-dot green" />
              <span className="terminal-title"><FaTerminal /> TSO/ISPF — z/OS</span>
            </div>
            <div className="terminal-body">
              {typingLines.map((line, i) => (
                <div
                  key={i}
                  className={`terminal-line ${i < visibleLines ? 'visible' : ''}`}
                >
                  {line}
                </div>
              ))}
              <span className="terminal-cursor" />
            </div>
          </div>

          <div className="floating-badges">
            <div className="float-badge b1">COBOL</div>
            <div className="float-badge b2">DB2</div>
            <div className="float-badge b3">JCL</div>
            <div className="float-badge b4">CICS</div>
            <div className="float-badge b5">VSAM</div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator">
        <FaChevronDown />
      </a>
    </section>
  )
}

export default Hero
