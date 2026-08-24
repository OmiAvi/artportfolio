import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'

const TMP = new THREE.Vector3()

// A real gallery "picture light": a slim brass bar on a thin standoff arm,
// mounted just above the frame — the fixture in the reference photo — not a
// distant ceiling spotlight. The bar is a rectAreaLight (a true linear light
// source, giving the soft even wash real picture lights produce); a dim,
// invisible companion spotlight rides along for real-time shadows, since
// rectAreaLights can't cast them.
export default function PictureLight({
  position,
  targetPosition,
  barWidth = 0.9,
  color = '#fff3da',
  washIntensity = 14,
  shadowIntensity = 9,
  angle = 0.55,
  penumbra = 0.75,
  distance = 6,
  castShadow = false,
  shadowMapSize = 1024,
}) {
  const fixtureRef = useRef()
  const rectRef = useRef()

  useLayoutEffect(() => {
    if (!fixtureRef.current) return
    TMP.set(...targetPosition)
    fixtureRef.current.lookAt(TMP)
    fixtureRef.current.rotateX(-Math.PI / 2)
    if (rectRef.current) rectRef.current.lookAt(TMP)
  }, [targetPosition])

  return (
    <group position={position}>
      {/* fixture body — oriented to visually aim at the painting */}
      <group ref={fixtureRef}>
        {/* wall mount plate */}
        <mesh position={[0, 0.012, 0]}>
          <boxGeometry args={[0.035, 0.03, 0.02]} />
          <meshStandardMaterial color="#8f6d3d" roughness={0.3} metalness={0.85} />
        </mesh>
        {/* standoff arm */}
        <mesh position={[0, -0.055, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.09, 8]} />
          <meshStandardMaterial color="#8f6d3d" roughness={0.3} metalness={0.85} />
        </mesh>
        {/* linear bar housing */}
        <mesh position={[0, -0.115, 0]} castShadow>
          <boxGeometry args={[barWidth, 0.045, 0.065]} />
          <meshStandardMaterial color="#c9a876" roughness={0.22} metalness={0.9} />
        </mesh>
        {/* glowing underside strip, the visible "light on" cue */}
        <mesh position={[0, -0.14, 0.006]}>
          <boxGeometry args={[barWidth * 0.94, 0.01, 0.045]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.2}
            roughness={0.5}
          />
        </mesh>
      </group>

      {/* the actual wash — a linear area light matching the bar */}
      <rectAreaLight
        ref={rectRef}
        position={[0, -0.13, 0]}
        width={barWidth * 0.94}
        height={0.16}
        intensity={washIntensity}
        color={color}
      />

      {/* dim, invisible companion spot — purely so people/frames cast real
          shadows, since rectAreaLight can't */}
      <spotLight
        position={[0, -0.1, 0]}
        target-position={targetPosition}
        angle={angle}
        penumbra={penumbra}
        intensity={shadowIntensity}
        color={color}
        distance={distance}
        decay={2}
        castShadow={castShadow}
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.025}
        shadow-radius={5}
        shadow-blurSamples={16}
      />
    </group>
  )
}
