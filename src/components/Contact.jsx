import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="section-container flex-center">
      <div className="glass-card" style={{ textAlign: 'center', maxWidth: '600px', width: '100%', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Let's Connect</h2>
        <p style={{ marginBottom: '3rem', fontSize: '1.2rem' }}>
          Whether you have a project in mind, want to discuss hardware architectures, or just want to say hi, feel free to reach out!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem' }}>
          <a href="https://github.com/bojanapuvikram-5025" target="_blank" rel="noreferrer" title="GitHub">
            <FaGithub size={40} />
          </a>
          <a href="https://www.linkedin.com/in/bojanapu-vikram-960062396?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" title="LinkedIn">
            <FaLinkedin size={40} />
          </a>
          <a href="mailto:bojanapuvikram2007@gmail.com" title="Email">
            <FaEnvelope size={40} />
          </a>
        </div>
      </div>
    </section>
  )
}
