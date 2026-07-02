import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import './index.css'

import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'

// A cool futuristic distorted sphere to represent the intersection of hardware & software
function AnimatedShape() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 64, 64]} scale={2.5}>
        <MeshDistortMaterial
          color="#000000"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive="#00f0ff"
          emissiveIntensity={0.2}
          wireframe
        />
      </Sphere>
    </Float>
  )
}

function BackgroundScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#39ff14" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#00f0ff" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <AnimatedShape />
    </>
  )
}

function App() {
  return (
    <div className="app-container" style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      
      {/* 3D Background */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
          <BackgroundScene />
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%', overflowY: 'auto', overflowX: 'hidden' }}>
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <Hero />
          <About />
          <Skills />
          <Contact />
        </main>
        
        {/* Footer */}
        <footer style={{ textAlign: 'center', padding: '3rem', color: '#555', marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p>© {new Date().getFullYear()} B. Vikram.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
