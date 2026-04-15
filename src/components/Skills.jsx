import { motion } from 'framer-motion'
import './Skills.css'

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'COBOL', level: 95 },
      { name: 'JCL', level: 95 },
      { name: 'Easytrieve', level: 85 },
      { name: 'SQL', level: 90 },
      { name: 'Java', level: 75 },
      { name: 'C#', level: 60 },
      { name: 'REXX', level: 70 },
    ]
  },
  {
    title: 'Databases & Storage',
    skills: [
      { name: 'DB2', level: 95 },
      { name: 'VSAM', level: 90 },
      { name: 'HDFS', level: 50 },
    ]
  },
  {
    title: 'Platforms & OS',
    skills: [
      { name: 'IBM Z/OS', level: 95 },
      { name: 'IBM MVS', level: 90 },
      { name: 'CICS', level: 80 },
      { name: 'AWS', level: 70 },
      { name: 'Windows', level: 70 },
      { name: 'UNIX', level: 65 },
    ]
  },
  {
    title: 'Tools & Utilities',
    skills: [
      { name: 'Changeman', level: 90 },
      { name: 'File-AID', level: 90 },
      { name: 'SPUFI', level: 85 },
      { name: 'ESP Scheduler', level: 85 },
      { name: 'MQ Series', level: 80 },
      { name: 'JIRA', level: 80 },
      { name: 'NDM / Connect:Direct', level: 75 },
    ]
  },
]

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Core competencies across the IBM Mainframe ecosystem</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <motion.div
              className="skill-category"
              key={ci}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
            >
              <h3 className="category-title">{cat.title}</h3>
              <div className="skill-list">
                {cat.skills.map((skill, si) => (
                  <div className="skill-item" key={si}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: si * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
