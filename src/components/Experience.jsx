import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './Experience.css'

const experiences = [
  {
    company: 'JP Morgan Chase Bank',
    role: 'Lead Mainframe Developer',
    period: 'October 2023 – Present',
    location: 'Full-time Employee',
    highlights: [
      'Joined as a full-time employee on the same mainframe project previously served via Virtusa',
      'Leading Mainframe development and enhancement of critical banking applications',
      'Contributing to modernization initiative — migrating legacy mainframe applications to Java and AWS cloud-based solutions',
      'Automation of daily reports and process workflows',
      'Development and enhancement of online/batch programs per business requirements',
      'Providing 24/7 beeper support and resolving production issues with root cause analysis',
      'Leading weekly status meetings and cross-team collaboration in Agile methodology',
      'Estimating service requests including minor and major enhancements',
      'Hosting and participating in knowledge sharing sessions across teams',
    ]
  },
  {
    company: 'JP Morgan Chase Bank',
    via: 'Virtusa Corporation',
    role: 'Lead Consultant',
    period: 'May 2021 – October 2023',
    location: 'Contract Engagement',
    highlights: [
      'Provided Mainframe development services to JP Morgan Chase Bank as a Virtusa consultant',
      'Automation of daily reports and process workflows',
      'Development and enhancement of online/batch programs per business requirements',
      'Performed regular maintenance tasks and handled ad-hoc requests and user queries',
      'Periodic monitoring of the system and generation of daily reports',
      'Impact analysis, coding, preparation of unit test plans and test results',
      'Involved in preparation and maintenance of various project artifacts',
    ]
  },
  {
    company: 'UPS (United Parcel Service)',
    via: 'IBM India Pvt. Ltd.',
    role: 'Technical Lead',
    period: 'April 2013 – May 2021',
    location: 'India',
    highlights: [
      'Led development and maintenance of Transport & Logistics applications processing global shipment data',
      'Managed DICOU suite: CSCF, SCL-BD, ODHI, DICOU, and Full Visibility Tracking (FVT) applications',
      'Developed solutions using CICS Web Support (CWS), VSAM, DB2, JCL, JavaScript, HTML, CSS, REXX',
      'Translated customer requirements into formal design documents and led development efforts',
      'Established quality procedures and continuously monitored team\'s adherence to quality goals',
      'Performed impact analysis and provided optimal estimates for Customer Technology Innovation programs',
      'Coordinated onsite-offshore operations and liaised with UPS stakeholders',
      'Automated manual processes and prepared daily statistics and reports',
      'Contributed to mainframe modernization efforts — converting legacy COBOL/JCL applications to Java and AWS cloud infrastructure',
    ]
  },
]

function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">Building enterprise solutions for global organizations</p>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              className="timeline-item"
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="company-name">{exp.company}</h3>
                    {exp.via && <p className="via-text">via {exp.via}</p>}
                  </div>
                  <span className="role-badge">{exp.role}</span>
                </div>
                <div className="timeline-meta">
                  <span><FaCalendarAlt /> {exp.period}</span>
                  <span><FaMapMarkerAlt /> {exp.location}</span>
                </div>
                <ul className="timeline-highlights">
                  {exp.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
