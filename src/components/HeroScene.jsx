import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Core() {
  const group = useRef(null)
  const ring = useRef(null)

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.22
    group.current.rotation.x += delta * 0.06
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.13
    if (ring.current) ring.current.rotation.z -= delta * 0.3
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color="#6552e0"
          emissive="#2c1a8c"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.28}
          flatShading
        />
      </mesh>
      <mesh scale={1.38}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshBasicMaterial color="#38e2f5" wireframe transparent opacity={0.17} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.8, 0.012, 16, 140]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, Math.PI / 6, 0]}>
        <torusGeometry args={[2.05, 0.007, 16, 140]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function Sparks() {
  const points = useRef(null)

  const geometry = useMemo(() => {
    const count = 460
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 2.1 + Math.random() * 2.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi)
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return buffer
  }, [])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.05
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.16
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.038}
        color="#9cc2ff"
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5.1], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 4]} intensity={38} color="#8b5cf6" distance={14} />
      <pointLight position={[-4, -2, 3]} intensity={26} color="#22d3ee" distance={14} />
      <pointLight position={[0, -4, -3]} intensity={18} color="#3b82f6" distance={12} />
      <Core />
      <Sparks />
    </Canvas>
  )
}
