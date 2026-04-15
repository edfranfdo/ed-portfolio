import { FaCogs, FaUsers, FaRocket, FaShieldAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './About.css'

const highlights = [
  { icon: <FaCogs />, title: 'Development & Automation', desc: 'Expert in COBOL, JCL, DB2 batch/online program development and process automation.' },
  { icon: <FaUsers />, title: 'Team Leadership', desc: 'Led teams across multiple roles — Team Lead, Developer, handling onsite-offshore coordination.' },
  { icon: <FaRocket />, title: 'Full SDLC', desc: 'End-to-end expertise: Analysis, Design, Coding, Testing, Implementation & Production Support.' },
  { icon: <FaShieldAlt />, title: 'Production Support', desc: '24/7 beeper support, root cause analysis, and timely resolution of critical production issues.' },
]

function About() {
  return (
    <section id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A seasoned Mainframe professional with a passion for enterprise-grade solutions
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I am a <strong>Lead Consultant</strong> at Virtusa, currently providing Mainframe development
              services to <strong>JP Morgan Chase Bank</strong>. With over 13 years of hands-on experience,
              I specialize in delivering robust solutions using IBM Mainframe technologies.
            </p>
            <p>
              My expertise spans the complete software development lifecycle — from requirement analysis
              and design to coding, testing, and production support. I have a proven track record of
              automating processes, optimizing batch operations, and ensuring system reliability for
              mission-critical banking and logistics applications.
            </p>
            <p>
              Previously at <strong>IBM India</strong>, I served as Technical Lead for UPS's Transport and
              Logistics project, managing development and maintenance of enterprise applications
              processing voluminous data across global operations.
            </p>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, i) => (
              <motion.div
                className="highlight-card"
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="highlight-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
