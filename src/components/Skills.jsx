import React from 'react'
import { Code2, Cpu, Database } from 'lucide-react'

export default function Skills() {
  const skills = [
    { name: 'Python', icon: <Code2 size={48} color="#39ff14" strokeWidth={1.5} />, desc: 'Backend logic, automation, data structures, and scripting algorithms.' },
    { name: 'Verilog', icon: <Cpu size={48} color="#00f0ff" strokeWidth={1.5} />, desc: 'Hardware description language for modeling and digital circuit design.' },
    { name: 'DSA', icon: <Database size={48} color="#ff00f0" strokeWidth={1.5} />, desc: 'Problem solving and algorithm optimization for complex systems.' }
  ]

  return (
    <section id="skills" className="section-container">
      <h2 style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '3rem' }}>Core Skills</h2>
      <div className="grid-3">
        {skills.map((skill, i) => (
          <div key={i} className="glass-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '50%' }}>
              {skill.icon}
            </div>
            <h3 style={{ fontSize: '1.8rem' }}>{skill.name}</h3>
            <p style={{ marginTop: '0.5rem' }}>{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
