import { useMemo } from 'react'
import { useLoader } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { generateArtworkTexture } from '../../utils/texture'

// A framed piece on the gallery wall: brass-lipped frame, linen mat,
// canvas (or photo, once `work.image` is supplied), and a small museum
// label plate beneath it. Positioned/rotated by the parent wall layout.
export default function FramedArtwork({ work, width = 1.4, large = false, aspect = 0.8 }) {
  const height = width / aspect
  const frameDepth = 0.06
  const matInset = large ? 0.08 : 0.06

  const texture = useMemo(
    () =>
      work.image
        ? null
        : generateArtworkTexture({
            palette: work.palette,
            mode: work.mode,
            seed: hashSeed(work.id),
          }),
    [work],
  )

  const photoTexture = work.image ? useLoader(THREE.TextureLoader, work.image) : null
  if (photoTexture) photoTexture.colorSpace = THREE.SRGBColorSpace

  const art = photoTexture ?? texture

  return (
    <group>
      {/* frame */}
      <mesh castShadow receiveShadow position={[0, 0, -frameDepth / 2]}>
        <boxGeometry args={[width + 0.12, height + 0.12, frameDepth]} />
        <meshStandardMaterial color="#2a2019" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0, -frameDepth / 2 + 0.001]}>
        <boxGeometry args={[width + 0.06, height + 0.06, frameDepth * 0.7]} />
        <meshStandardMaterial color="#a9814a" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* mat */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#f2ede1" roughness={0.9} />
      </mesh>
      {/* artwork */}
      <mesh position={[0, 0, 0.003]}>
        <planeGeometry args={[width - matInset, height - matInset]} />
        <meshStandardMaterial map={art ?? null} color={art ? '#ffffff' : '#888'} roughness={0.85} />
      </mesh>
      {/* label */}
      <group position={[0, -height / 2 - 0.16, 0]}>
        <Text
          fontSize={0.045}
          maxWidth={width}
          anchorX="center"
          anchorY="top"
          color="#2a2019"
          letterSpacing={0.02}
        >
          {work.title.toUpperCase()}
        </Text>
        <Text
          position={[0, -0.07, 0]}
          fontSize={0.032}
          maxWidth={width}
          anchorX="center"
          anchorY="top"
          color="#6b6355"
        >
          {[work.medium, work.year].filter(Boolean).join(' · ')}
        </Text>
      </group>
    </group>
  )
}

function hashSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  return h || 1
}
