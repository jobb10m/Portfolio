import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import * as THREE from 'three'

function FloatingCodeFragments() {
  const group = useRef<THREE.Group>(null)
  const fragments = useMemo(() => {
    const items = []
    const symbols = ['{ }', '</>', '=>', '[]', '()', 'fn', 'API', 'DB']
    for (let i = 0; i < 12; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4 - 2,
        ] as [number, number, number],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
        scale: 0.15 + Math.random() * 0.2,
        symbol: symbols[i % symbols.length],
        speed: 0.2 + Math.random() * 0.3,
      })
    }
    return items
  }, [])

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.elapsedTime * 0.05
    group.current.children.forEach((child, i) => {
      child.position.y += Math.sin(state.clock.elapsedTime * fragments[i].speed + i) * 0.002
    })
  })

  return (
    <group ref={group}>
      {fragments.map((f, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
          <mesh position={f.position} rotation={f.rotation} scale={f.scale}>
            <boxGeometry args={[1.2, 0.6, 0.08]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#22d3ee"
              emissiveIntensity={0.15}
              metalness={0.6}
              roughness={0.3}
              transparent
              opacity={0.7}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function CentralCore() {
  const mesh = useRef<THREE.Mesh>(null)
  const { mouse } = useThree()

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.15
    mesh.current.rotation.y = state.clock.elapsedTime * 0.2
    // Subtle mouse influence
    mesh.current.rotation.x += mouse.y * 0.1
    mesh.current.rotation.y += mouse.x * 0.1
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={mesh} scale={1.4}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#22d3ee"
          emissive="#3b82f6"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.8}
          distort={0.35}
          speed={2}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={2.2}>
        <torusGeometry args={[1, 0.02, 16, 100]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 3]} scale={2.6}>
        <torusGeometry args={[1, 0.015, 16, 100]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.2} />
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const points = useRef<THREE.Points>(null)
  const count = 400

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!points.current) return
    points.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#22d3ee"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
      <pointLight position={[-5, -3, 2]} intensity={0.6} color="#a855f7" />
      <pointLight position={[0, 0, 5]} intensity={0.4} color="#3b82f6" />

      <CentralCore />
      <FloatingCodeFragments />
      <ParticleField />
      <Stars radius={40} depth={40} count={1200} factor={3} saturation={0} fade speed={0.5} />
    </>
  )
}

interface HeroSceneProps {
  reduced?: boolean
}

export default function HeroScene({ reduced = false }: HeroSceneProps) {
  if (reduced) {
    return (
      <div className="absolute inset-0 bg-radial-glow opacity-40 pointer-events-none" />
    )
  }

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
