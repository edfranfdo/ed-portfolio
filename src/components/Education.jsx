import { FaGraduationCap } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './Education.css'

function Education() {
  return (
    <section id="education">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Academic foundation</p>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="edu-icon-wrap">
            <FaGraduationCap />
          </div>
          <div className="edu-content">
            <h3>Bachelor's in Computer Science Engineering</h3>
            <p className="edu-school">Maharaja Institute of Technology</p>
            <p className="edu-university">Anna University — Coimbatore, India</p>
            <span className="edu-year">Class of 2011</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
