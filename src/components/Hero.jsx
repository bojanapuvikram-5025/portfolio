import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="section-container flex-center" style={{ minHeight: '100vh', textAlign: 'center' }}>
      <div style={{ pointerEvents: 'none' }}>
        <h1>Hi, I'm B. Vikram</h1>
        <h2>Python Developer & Hardware Enthusiast</h2>
        <p style={{ maxWidth: '600px', margin: '2rem auto' }}>
          Bridging the gap between software logic and hardware architecture.
        </p>
        <div style={{ pointerEvents: 'auto' }}>
          <a href="#about" className="btn" style={{ marginRight: '1.5rem' }}>About Me</a>
          <a href="#contact" className="btn">Get in Touch</a>
        </div>
      </div>
    </section>
  )
}
