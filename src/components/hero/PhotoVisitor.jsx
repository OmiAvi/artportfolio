import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

// A gallery visitor as a lit, alpha-cut photo cutout rather than a modeled
// mannequin — the standard architectural-visualization technique for real
// people in a 3D scene. The plane billboards on the Y axis only (it turns
// to face the camera but never tilts), and sits lit by the room's real
// spotlights so it picks up the same warm falloff as the paintings.
//
// Swap `image` for a real transparent-background photo (person viewed from
// behind/three-quarter, feet near the bottom of the frame) to replace the
// placeholder cutout — see public/images/people/.
export default function PhotoVisitor({
  position = [0, 0, 0],
  image = '/images/people/visitor-a.png',
  height = 1.78,
  aspect = 600 / 1400,
}) {
  const group = useRef()
  const texture = useTexture(image)
  texture.colorSpace = THREE.SRGBColorSpace

  useFrame(({ camera }) => {
    if (!group.current) return
    const dx = camera.position.x - group.current.position.x
    const dz = camera.position.z - group.current.position.z
    group.current.rotation.y = Math.atan2(dx, dz)
  })

  const width = height * aspect

  return (
    <group ref={group} position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          transparent
          alphaTest={0.35}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* faint contact AO — masks the small gap real-time shadow bias leaves
          right at the feet; the real shadow (from the picture lights) does
          the actual work of grounding the figure */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <circleGeometry args={[width * 0.32, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  )
}
