import { FaTrophy, FaStar, FaMedal, FaAward } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './Achievements.css'

const achievements = [
  {
    icon: <FaTrophy />,
    title: 'Top Contributor Award',
    desc: 'Performance award for being the TOP contributor of the year — Excellence and Eminence Award',
    year: '2014',
  },
  {
    icon: <FaStar />,
    title: 'Shining Star Award',
    desc: 'Account-level recognition for successful deliveries',
    year: '2015 & 2017',
  },
  {
    icon: <FaMedal />,
    title: 'Top Contribution Award',
    desc: 'Recognized by UPS management for outstanding contributions',
    year: '2016 & 2018',
  },
  {
    icon: <FaAward />,
    title: 'Rising Star Award',
    desc: 'Account-level recognition for successful deliveries and exceptional performance',
    year: '2014 & 2016',
  },
]

function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Awards & Achievements</h2>
          <p className="section-subtitle">Recognized for excellence and consistent delivery</p>
        </motion.div>

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <motion.div
              className="achievement-card"
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="achievement-icon">{a.icon}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <span className="achievement-year">{a.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
