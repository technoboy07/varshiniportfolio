import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const About = () => {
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
    <section id="about" className="about">
      <div className="section-number">01</div>
      <div className="container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="about-header" variants={itemVariants}>
            <div className="section-label">About Varshini</div>
            <h2 className="text-medium">Not Everyone Gets Here. You Did.</h2>
            <div className="divider"></div>
          </motion.div>

          <motion.div className="about-main-content" variants={itemVariants}>
            <motion.div 
              className="about-image-wrapper"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <img 
                src="/assets/Picture1.png" 
                alt="Varshini - Digital Creator, Anchor, Social Media Personality"
                className="about-image"
              />
              <div className="about-image-glow"></div>
            </motion.div>
            
            <div className="about-text">
              <p className="text-body">
                Varshini is a passionate and confident digital creator from Chennai, who began her journey in the world of media by sharing lifestyle and entertainment content through her personal vlog channel. With her creative energy and natural screen presence, she has captured audiences across Instagram and YouTube, inspiring them through relatable storytelling, authentic engagement, and cinematic content.
              </p>
            </div>
          </motion.div>

          <motion.div className="about-details" variants={itemVariants}>
            <div className="detail-item">
              <div className="detail-label">Name</div>
              <div className="detail-value">Varshini</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Location</div>
              <div className="detail-value">Chennai</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Phone</div>
              <div className="detail-value">8807036990</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Email</div>
              <div className="detail-value">varshinibharathiyar26@gmail.com</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

