import { useRef, useState, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Sphere } from '@react-three/drei'

const COLORS = {
  satisfied: '#4ade80',
  neutral: '#facc15',
  unsatisfied: '#f87171',
}

const KO = {
  satisfied: '만족',
  neutral: '중립',
  unsatisfied: '불만족',
}

const THEME = {
  dark: { bg: '#0f0f0f', line: '#2a2a2a' },
  light: { bg: '#f5f5f0', line: '#cccccc' },
}

function CameraFitter({ personas, fitRef }) {
  const { camera } = useThree()
  const controls = useThree((s) => s.controls)
  const targetPos = useRef(null)
  const targetLookAt = useRef(new THREE.Vector3())

  useFrame(() => {
    if (!targetPos.current) return
    camera.position.lerp(targetPos.current, 0.07)
    if (controls) {
      controls.target.lerp(targetLookAt.current, 0.07)
      controls.update()
    }
    if (camera.position.distanceTo(targetPos.current) < 0.08) {
      camera.position.copy(targetPos.current)
      targetPos.current = null
    }
  })

  useEffect(() => {
    fitRef.current = () => {
      if (!personas.length) return
      const box = new THREE.Box3()
      personas.forEach((p) =>
        box.expandByPoint(new THREE.Vector3(p.position_3d.x, p.position_3d.y, p.position_3d.z))
      )
      const center = new THREE.Vector3()
      box.getCenter(center)
      const size = new THREE.Vector3()
      box.getSize(size)
      const maxDim = Math.max(size.x, size.y, size.z, 2)
      const fovRad = (camera.fov * Math.PI) / 180
      const dist = (maxDim / 2 / Math.tan(fovRad / 2)) * 1.7
      targetLookAt.current.copy(center)
      targetPos.current = new THREE.Vector3(center.x, center.y, center.z + dist)
    }
  }, [personas, camera])

  return null
}

function ConnectionLines({ personas, lineColor }) {
  const geometry = useMemo(() => {
    const positions = []
    for (let i = 0; i < personas.length; i++) {
      for (let j = i + 1; j < personas.length; j++) {
        const a = personas[i].position_3d
        const b = personas[j].position_3d
        const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 3.0) {
          positions.push(a.x, a.y, a.z, b.x, b.y, b.z)
        }
      }
    }
    const geom = new THREE.BufferGeometry()
    if (positions.length > 0) {
      geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    }
    return geom
  }, [personas])

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={lineColor} transparent opacity={0.4} />
    </lineSegments>
  )
}

function PersonaSphere({ persona, onSelect, isSelected }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const color = COLORS[persona.satisfaction_state]
  const scale = isSelected ? 1.6 : hovered ? 1.4 : 1.0

  return (
    <group position={[persona.position_3d.x, persona.position_3d.y, persona.position_3d.z]}>
      <Sphere
        ref={meshRef}
        args={[0.08, 16, 16]}
        scale={scale}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => { e.stopPropagation(); onSelect(persona) }}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.4}
          metalness={0.6}
        />
      </Sphere>

      {hovered && (
        <Html distanceFactor={10} style={{ pointerEvents: 'none' }}>
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '2px',
            padding: '8px 12px',
            whiteSpace: 'nowrap',
            fontFamily: "'Inter', sans-serif",
          }}>
            <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text)', marginBottom: '2px' }}>
              {persona.name}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{persona.occupation}</div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              marginTop: '4px', fontSize: '11px', color: COLORS[persona.satisfaction_state],
            }}>
              <span style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: COLORS[persona.satisfaction_state],
              }} />
              {KO[persona.satisfaction_state]}
            </div>
          </div>
        </Html>
      )}
    </group>
  )
}

export default function ParticleCloud({ personas, onSelect, selectedId, fitRef, mode }) {
  const theme = THEME[mode] || THEME.dark

  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      camera={{ position: [0, 0, 22], fov: 60 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={[theme.bg]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        makeDefault
        minDistance={5}
        maxDistance={50}
      />

      <CameraFitter personas={personas} fitRef={fitRef} />
      <ConnectionLines personas={personas} lineColor={theme.line} />

      {personas.map((p) => (
        <PersonaSphere
          key={p.id}
          persona={p}
          onSelect={onSelect}
          isSelected={p.id === selectedId}
        />
      ))}
    </Canvas>
  )
}
