import React from 'react'
import { motion } from 'framer-motion'
import { FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const socialLinks = [
    {
      icon: <FaInstagram />,
      name: 'Instagram',
      url: 'https://instagram.com/varshuslifestyle',
      handle: '@varshuslifestyle',
    },
    {
      icon: <FaYoutube />,
      name: 'YouTube',
      url: 'https://youtube.com/@varshuslifestyle',
      handle: 'Varshus Lifestyle',
    },
  ]

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'varshinibharathiyar26@gmail.com',
      link: 'mailto:varshinibharathiyar26@gmail.com',
    },
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '8807036990',
      link: 'tel:8807036990',
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Chennai',
      link: null,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="contact" className="contact">
      <div className="section-number">05</div>
      <div className="container">
        <motion.div
          className="contact-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="contact-header" variants={itemVariants}>
            <div className="section-label">Connect with Varshini</div>
            <h2 className="text-medium">Your Move</h2>
            <div className="divider"></div>
            <p className="text-body" style={{ maxWidth: '700px', margin: '0 auto' }}>
              Varshini continues to explore new opportunities in the world of digital and broadcast media. Her goal is to connect with audiences through authentic storytelling, creativity, and a passion for performance.
            </p>
          </motion.div>

          <div className="contact-sections">
            <motion.div className="contact-social" variants={itemVariants}>
              <h3 className="contact-section-title">Social Media</h3>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.05, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="social-icon">{social.icon}</div>
                    <div className="social-info">
                      <div className="social-name">{social.name}</div>
                      <div className="social-handle">{social.handle}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div className="contact-info" variants={itemVariants}>
              <h3 className="contact-section-title">Contact Information</h3>
              <div className="contact-details">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    className="contact-detail-item"
                    whileHover={{ x: 10 }}
                  >
                    <div className="contact-detail-icon">{info.icon}</div>
                    <div className="contact-detail-content">
                      <div className="contact-detail-label">{info.label}</div>
                      {info.link ? (
                        <a href={info.link} className="contact-detail-value">
                          {info.value}
                        </a>
                      ) : (
                        <div className="contact-detail-value">{info.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <p className="footer-text">
            © 2025 Varshini. All rights reserved.
          </p>
        </div>
      </motion.footer>
    </section>
  )
}

export default Contact

