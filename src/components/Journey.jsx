import React from 'react'
import { motion } from 'framer-motion'
import { FaYoutube, FaInstagram, FaVideo } from 'react-icons/fa'
import './Journey.css'

const Journey = () => {
  const journeyItems = [
    {
      icon: <FaVideo />,
      title: 'Started Vlog Channel',
      description: "Launched 'Varshu's Lifestyle' — showcasing lifestyle, fashion, and personal moments through authentic storytelling.",
    },
    {
      icon: <FaInstagram />,
      title: 'Built Social Media Presence',
      description: 'Grew a dedicated audience across Instagram and YouTube through visually creative reels and short videos.',
    },
    {
      icon: <FaYoutube />,
      title: 'Creative Collaborations',
      description: 'Collaborated with popular artists and content creators, expanding media presence and creative network.',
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="journey" className="journey">
      <div className="section-number">02</div>
      <div className="container">
        <motion.div
          className="journey-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="journey-header" variants={itemVariants}>
            <div className="section-label">Social Media Journey</div>
            <h2 className="text-medium">When Success Starts to Feel Too Small</h2>
            <div className="divider"></div>
          </motion.div>

          <div className="journey-grid">
            {journeyItems.map((item, index) => (
              <motion.div
                key={index}
                className="journey-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="journey-icon">{item.icon}</div>
                <h3 className="journey-card-title">{item.title}</h3>
                <p className="journey-card-description">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Journey

