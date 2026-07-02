import React from 'react'

export default function About() {
  return (
    <section id="about" className="section-container">
      <div className="glass-card">
        <h2>About Me</h2>
        <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'center' }}>
          
          {/* Profile Image */}
          <div style={{ flex: '0 0 auto', margin: '0 auto' }}>
            <div style={{ 
              width: '200px', 
              height: '200px', 
              borderRadius: '50%', 
              overflow: 'hidden', 
              border: '4px solid var(--accent-blue)',
              boxShadow: '0 0 20px rgba(0,240,255,0.3)' 
            }}>
              <img src="/profile.png" alt="B. Vikram" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          <div style={{ flex: '1 1 300px' }}>
            <p style={{ marginBottom: '1.5rem' }}>
              I am a passionate developer with a unique blend of skills spanning high-level software development and low-level hardware design. My journey involves crafting efficient algorithms in Python and designing robust digital circuits using Verilog.
            </p>
            <p>
              I thrive on solving complex problems and exploring the intersection of Data Structures and Algorithms with real-world applications. When I'm not coding, I'm exploring new technologies and hardware architectures.
            </p>
          </div>
          <div style={{ flex: '1 1 250px', background: 'rgba(0,240,255,0.05)', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(0,240,255,0.2)' }}>
            <h3 style={{ color: 'var(--accent-green)', fontSize: '1.2rem', marginBottom: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Details</h3>
            <ul style={{ listStyle: 'none', color: '#a0a0a0' }}>
              <li style={{ marginBottom: '0.8rem' }}><strong style={{color: '#fff', marginRight: '0.5rem'}}>Name:</strong> B. Vikram</li>
              <li style={{ marginBottom: '0.8rem' }}><strong style={{color: '#fff', marginRight: '0.5rem'}}>DOB:</strong> 20-08-2007</li>
              <li><strong style={{color: '#fff', marginRight: '0.5rem'}}>Interests:</strong> Coding, Hardware, AI</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
