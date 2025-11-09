import React from 'react'
import { motion } from 'framer-motion'
import { FaTv, FaTrophy } from 'react-icons/fa'
import './MediaFeatures.css'

const MediaFeatures = () => {
  const features = [
    {
      icon: <FaTv />,
      title: 'Media Interviews',
      description: 'Interviewed by Behind Talkies and Mercury Digital channels, sharing her social media journey and insights.',
    },
    {
      icon: <FaTrophy />,
      title: 'Vijay TV Recognition',
      description: "Featured on Vijay TV's popular debate show 'Neeya Naana', where she won recognition for her participation.",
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="media" className="media-features">
      <div className="section-number">04</div>
      <div className="container">
        <motion.div
          className="media-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="media-header" variants={itemVariants}>
            <div className="section-label">Media Features</div>
            <h2 className="text-medium">Entering the Inner Circle</h2>
            <div className="divider"></div>
            <p className="text-body" style={{ maxWidth: '700px', margin: '0 auto' }}>
              You don't need someone to teach you how to win; you've mastered that already. What you need is recognition for the achievements that matter.
            </p>
          </motion.div>

          <div className="media-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="media-card"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="media-icon-wrapper">
                  <div className="media-icon">{feature.icon}</div>
                </div>
                <h3 className="media-title">{feature.title}</h3>
                <p className="media-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default MediaFeatures

