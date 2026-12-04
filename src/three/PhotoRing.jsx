import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const R = 6
const H = 2.7

function Card({ item, index, count, onHover, onSelect, hovered }) {
  const tex = useTexture(item.src)
  const mesh = useRef()
  const slot = (Math.PI * 2) / count
  const theta = slot * 0.78

  const geometry = useMemo(
    () => new THREE.CylinderGeometry(R, R, H, 24, 1, true, index * slot - theta / 2, theta),
    [index, slot, theta],
  )

  useLayoutEffect(() => {
    // cover-fit the photo inside the curved card, and un-mirror it (we view the cylinder from inside)
    const img = tex.image
    const cardAspect = (theta * R) / H
    const imgAspect = img.width / img.height
    let sx = 1, sy = 1
    if (imgAspect > cardAspect) sx = cardAspect / imgAspect
    else sy = imgAspect / cardAspect
    tex.wrapS = THREE.RepeatWrapping
    tex.repeat.set(-sx, sy)
    tex.offset.set((1 + sx) / 2, (1 - sy) / 2)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    tex.needsUpdate = true
  }, [tex, theta])

  const isHovered = hovered === index
  useFrame((_, dt) => {
    const s = THREE.MathUtils.damp(mesh.current.scale.y, isHovered ? 1.06 : 1, 6, dt)
    mesh.current.scale.set(1, s, 1)
    mesh.current.material.opacity = THREE.MathUtils.damp(mesh.current.material.opacity, hovered === null || isHovered ? 1 : 0.55, 6, dt)
  })

  return (
    <mesh
      ref={mesh}
      geometry={geometry}
      position-y={index % 2 ? 0.28 : -0.28}
      onPointerOver={(e) => { e.stopPropagation(); onHover(index) }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => { e.stopPropagation(); if (e.delta < 6) onSelect(item) }}
    >
      <meshBasicMaterial map={tex} side={THREE.BackSide} transparent toneMapped={false} />
    </mesh>
  )
}

function Ring({ items, onHover, onSelect, hovered, scrollRef }) {
  const group = useRef()
  const drag = useRef({ active: false, x: 0, vel: 0, rot: 0 })
  const { gl } = useThree()

  useEffect(() => {
    const el = gl.domElement
    const d = drag.current
    const down = (e) => { d.active = true; d.x = e.clientX; el.setPointerCapture?.(e.pointerId) }
    const move = (e) => {
      if (!d.active) return
      const dx = e.clientX - d.x
      d.x = e.clientX
      d.vel = dx * 0.0035
      d.rot += d.vel
    }
    const up = () => { d.active = false }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [gl])

  useFrame((_, dt) => {
    const d = drag.current
    if (!d.active) {
      d.vel *= Math.pow(0.04, dt) // inertia
      d.rot += d.vel + (hovered === null ? dt * 0.04 : 0)
    }
    const target = d.rot + scrollRef.current * Math.PI * 1.2
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, target, 5, dt)
  })

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Card key={it.slug} item={it} index={i} count={items.length} onHover={onHover} onSelect={onSelect} hovered={hovered} />
      ))}
    </group>
  )
}

export default function PhotoRing({ items, active, onHover, onSelect, hovered, scrollRef }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 0.01], fov: 58, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y', cursor: hovered !== null ? 'pointer' : 'grab' }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Ring items={items} onHover={onHover} onSelect={onSelect} hovered={hovered} scrollRef={scrollRef} />
      </Suspense>
    </Canvas>
  )
}
