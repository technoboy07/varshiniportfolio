import React from 'react'
import { motion } from 'framer-motion'
import { FaHandshake, FaUsers } from 'react-icons/fa'
import './Collaborations.css'

const Collaborations = () => {
  const collaborations = [
    {
      type: 'Brands',
      icon: <FaHandshake />,
      items: [
        'The Cakey Bites',
        'Tunisha Beauty Bangles',
      ],
    },
    {
      type: 'Artists',
      icon: <FaUsers />,
      items: [
        'Mohana VJ',
        'Yamuna Chinnadurai',
        'Cegavalli',
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="collaborations" className="collaborations">
      <div className="section-number">03</div>
      <div className="container">
        <motion.div
          className="collaborations-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="collaborations-header" variants={itemVariants}>
            <div className="section-label">Collaborations & Highlights</div>
            <h2 className="text-medium">The First Climb</h2>
            <div className="divider"></div>
            <p className="text-body" style={{ maxWidth: '700px', margin: '0 auto' }}>
              You've done enough to prove yourself. Now it's time to find your peace, reconnect with your purpose, and step into your power.
            </p>
          </motion.div>

          <div className="collaborations-grid">
            {collaborations.map((collab, index) => (
              <motion.div
                key={index}
                className="collaboration-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="collaboration-icon">{collab.icon}</div>
                <h3 className="collaboration-type">{collab.type}</h3>
                <ul className="collaboration-list">
                  {collab.items.map((item, idx) => (
                    <li key={idx} className="collaboration-item">
                      <span className="collaboration-bullet"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Collaborations

