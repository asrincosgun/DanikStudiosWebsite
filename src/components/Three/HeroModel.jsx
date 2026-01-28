import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const HeroModel = ({ scrollProgress }) => {
  const meshRef = useRef()
  const wireframeRef = useRef()
  const glowRef = useRef()

  // Create icosahedron geometry
  const geometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(1.5, 1)
  }, [])

  // Custom shader material for the glow effect
  const glowMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color('#6B21A8') },
        color2: { value: new THREE.Color('#22D3EE') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          vec3 gradient = mix(color1, color2, sin(vPosition.y * 2.0 + time) * 0.5 + 0.5);
          gl_FragColor = vec4(gradient, intensity * 0.8);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    })
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (meshRef.current) {
      // Base rotation
      meshRef.current.rotation.x = time * 0.1
      meshRef.current.rotation.y = time * 0.15

      // Scroll-based transformations
      const scrollRotation = scrollProgress * Math.PI * 4
      meshRef.current.rotation.z = scrollRotation

      // Scale based on scroll
      const baseScale = 1 + Math.sin(time * 0.5) * 0.05
      const scrollScale = 1 - scrollProgress * 0.3
      meshRef.current.scale.setScalar(baseScale * scrollScale)

      // Position based on scroll (move up and to the right as user scrolls)
      meshRef.current.position.y = scrollProgress * 2
      meshRef.current.position.x = scrollProgress * 1.5
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = time * 0.1
      wireframeRef.current.rotation.y = time * 0.15
      wireframeRef.current.rotation.z = scrollProgress * Math.PI * 4

      const baseScale = 1 + Math.sin(time * 0.5) * 0.05
      const scrollScale = 1 - scrollProgress * 0.3
      wireframeRef.current.scale.setScalar(baseScale * scrollScale)
      wireframeRef.current.position.y = scrollProgress * 2
      wireframeRef.current.position.x = scrollProgress * 1.5
    }

    if (glowRef.current) {
      glowRef.current.rotation.x = time * 0.1
      glowRef.current.rotation.y = time * 0.15
      glowRef.current.rotation.z = scrollProgress * Math.PI * 4
      glowRef.current.material.uniforms.time.value = time

      const baseScale = 1.2 + Math.sin(time * 0.5) * 0.05
      const scrollScale = 1 - scrollProgress * 0.3
      glowRef.current.scale.setScalar(baseScale * scrollScale)
      glowRef.current.position.y = scrollProgress * 2
      glowRef.current.position.x = scrollProgress * 1.5
    }
  })

  return (
    <group>
      {/* Main solid mesh */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          color="#1A1A25"
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireframeRef} geometry={geometry}>
        <meshBasicMaterial
          color="#9333EA"
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Glow effect */}
      <mesh ref={glowRef} geometry={geometry} material={glowMaterial} scale={1.2} />
    </group>
  )
}

export default HeroModel
