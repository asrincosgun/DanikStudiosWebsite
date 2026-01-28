import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Preload } from '@react-three/drei'
import HeroModel from './HeroModel'
import Particles from './Particles'
import './Scene.css'

const Scene = ({ scrollProgress }) => {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#9333EA" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#22D3EE" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            color="#6B21A8"
          />

          {/* 3D Elements */}
          <HeroModel scrollProgress={scrollProgress} />
          <Particles count={500} />

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default Scene
