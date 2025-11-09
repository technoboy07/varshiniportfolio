import React from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Collaborations from './components/Collaborations'
import MediaFeatures from './components/MediaFeatures'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About />
      <Journey />
      <Collaborations />
      <MediaFeatures />
      <Contact />
    </div>
  )
}

export default App

