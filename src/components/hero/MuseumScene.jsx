import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, MeshReflectorMaterial, useTexture } from '@react-three/drei'
import { EffectComposer, SSAO, Bloom } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js'
import FramedArtwork from './FramedArtwork'
import PhotoVisitor from './PhotoVisitor'
import PictureLight from './PictureLight'
import { works } from '../../data/works'

RectAreaLightUniformsLib.init()

const WALL_Z = -3

function tile(texture, repeatX, repeatY) {
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeatX, repeatY)
  return texture
}

function useFloorMaterial() {
  const t = useTexture({
    map: '/textures/floor/herringbone_parquet_diff_1k.jpg',
    roughnessMap: '/textures/floor/herringbone_parquet_rough_1k.jpg',
    normalMap: '/textures/floor/herringbone_parquet_nor_gl_1k.jpg',
  })
  t.map.colorSpace = THREE.SRGBColorSpace
  Object.values(t).forEach((tex) => tile(tex, 5, 5))
  return t
}

function useWallMaterial() {
  const t = useTexture({
    map: '/textures/wall/white_stucco_diff_1k.jpg',
    roughnessMap: '/textures/wall/white_stucco_rough_1k.jpg',
    normalMap: '/textures/wall/white_stucco_nor_gl_1k.jpg',
  })
  t.map.colorSpace = THREE.SRGBColorSpace
  Object.values(t).forEach((tex) => tile(tex, 3, 2))
  return t
}

function CameraRig() {
  const { camera, pointer } = useThree()
  const target = useRef(new THREE.Vector3(0, 1.5, WALL_Z + 0.05))

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const driftX = Math.sin(t * 0.06) * 0.35
    const driftY = 1.55 + Math.sin(t * 0.09) * 0.06
    const px = pointer.x * 0.28
    const py = pointer.y * 0.12

    camera.position.x += (driftX + px - camera.position.x) * 0.02
    camera.position.y += (driftY + py - camera.position.y) * 0.02
    camera.position.z += (3.7 - camera.position.z) * 0.02

    target.current.x += (pointer.x * 0.5 - target.current.x) * 0.01
    camera.lookAt(target.current.x, 2.0, WALL_Z + 0.4)
  })

  return null
}

function Room() {
  const [center, left, right, sideL, sideR, sideL2, sideR2] = works
  const floorMap = useFloorMaterial()
  const wallMap = useWallMaterial()

  return (
    <group>
      {/* floor: real satin-matte oak herringbone photo texture — soft sheen,
          not a mirror; barely any reflection, like real gallery parquet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <MeshReflectorMaterial
          {...floorMap}
          blur={[600, 200]}
          resolution={512}
          mixBlur={8}
          mixStrength={0.8}
          roughness={1}
          depthScale={0}
          minDepthThreshold={0.9}
          metalness={0}
        />
      </mesh>

      {/* back wall, real plaster photo texture */}
      <mesh position={[0, 3, WALL_Z]} receiveShadow>
        <planeGeometry args={[9, 6]} />
        <meshStandardMaterial {...wallMap} roughness={1} />
      </mesh>

      {/* side walls, angled off into the distance for depth */}
      <mesh position={[-4.4, 3, -1]} rotation={[0, Math.PI / 2.5, 0]} receiveShadow>
        <planeGeometry args={[7, 6]} />
        <meshStandardMaterial {...wallMap} roughness={1} />
      </mesh>
      <mesh position={[4.4, 3, -1]} rotation={[0, -Math.PI / 2.5, 0]} receiveShadow>
        <planeGeometry args={[7, 6]} />
        <meshStandardMaterial {...wallMap} roughness={1} />
      </mesh>

      {/* ceiling cove light strip */}
      <mesh position={[0, 5.4, WALL_Z + 1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 0.5]} />
        <meshBasicMaterial color="#fff6e6" />
      </mesh>

      {/* centerpiece, lit by its own picture light mounted just above the frame */}
      <group position={[0, 1.6, WALL_Z + 0.05]}>
        <FramedArtwork work={center} width={2.1} aspect={center.aspect} large />
      </group>
      <PictureLight
        position={[0, 3.19, WALL_Z + 0.25]}
        targetPosition={[0, 1.55, WALL_Z + 0.05]}
        barWidth={1.8}
        washIntensity={20}
        shadowIntensity={12}
        distance={7}
        castShadow
      />

      {/* flanking pieces on the back wall, each with its own picture light */}
      <group position={[-2.6, 1.5, WALL_Z + 0.05]} rotation={[0, 0.05, 0]}>
        <FramedArtwork work={left} width={1.1} aspect={left.aspect} />
      </group>
      <PictureLight
        position={[-2.6, 2.45, WALL_Z + 0.25]}
        targetPosition={[-2.6, 1.45, WALL_Z + 0.05]}
        barWidth={0.93}
        washIntensity={13}
        shadowIntensity={8}
        distance={5}
      />
      <group position={[2.6, 1.5, WALL_Z + 0.05]} rotation={[0, -0.05, 0]}>
        <FramedArtwork work={right} width={1.1} aspect={right.aspect} />
      </group>
      <PictureLight
        position={[2.6, 2.45, WALL_Z + 0.25]}
        targetPosition={[2.6, 1.45, WALL_Z + 0.05]}
        barWidth={0.93}
        washIntensity={13}
        shadowIntensity={8}
        distance={5}
        castShadow
      />

      {/* pieces on the receding side walls — two per wall, front and back */}
      <group position={[-4.15, 1.55, 0.6]} rotation={[0, Math.PI / 2.5, 0]}>
        <FramedArtwork work={sideL} width={1.05} aspect={sideL.aspect} />
      </group>
      <PictureLight
        position={[-3.91, 2.47, 0.68]}
        targetPosition={[-4.15, 1.5, 0.6]}
        barWidth={0.89}
        washIntensity={13}
        shadowIntensity={8}
        distance={5}
      />
      <group position={[-3.656, 1.55, -0.922]} rotation={[0, Math.PI / 2.5, 0]}>
        <FramedArtwork work={sideL2} width={1.05} aspect={sideL2.aspect} />
      </group>
      <PictureLight
        position={[-3.418, 2.47, -0.845]}
        targetPosition={[-3.656, 1.5, -0.922]}
        barWidth={0.89}
        washIntensity={13}
        shadowIntensity={8}
        distance={5}
      />
      <group position={[4.15, 1.55, 0.6]} rotation={[0, -Math.PI / 2.5, 0]}>
        <FramedArtwork work={sideR} width={1.05} aspect={sideR.aspect} />
      </group>
      <PictureLight
        position={[3.91, 2.47, 0.68]}
        targetPosition={[4.15, 1.5, 0.6]}
        barWidth={0.89}
        washIntensity={13}
        shadowIntensity={8}
        distance={5}
      />
      <group position={[3.656, 1.55, -0.922]} rotation={[0, -Math.PI / 2.5, 0]}>
        <FramedArtwork work={sideR2} width={1.05} aspect={sideR2.aspect} />
      </group>
      <PictureLight
        position={[3.418, 2.47, -0.845]}
        targetPosition={[3.656, 1.5, -0.922]}
        barWidth={0.89}
        washIntensity={13}
        shadowIntensity={8}
        distance={5}
      />

      {/* visitors, backs to camera, drawn into the work */}
      <PhotoVisitor
        position={[-0.85, 0, -1.15]}
        image="/images/people/visitor-a.png"
        height={1.75}
        aspect={600 / 1400}
      />
      <PhotoVisitor
        position={[1.55, 0, -1.55]}
        image="/images/people/visitor-b.png"
        height={1.68}
        aspect={344 / 1400}
      />
    </group>
  )
}

function Lighting() {
  return (
    <>
      {/* kept deliberately dim — the picture lights, not ambient fill, should be
          doing the actual work of lighting the room, like a real gallery */}
      <hemisphereLight args={['#fdf3df', '#141210', 0.28]} />
      <ambientLight intensity={0.1} />
      <rectAreaLight
        position={[0, 4.4, WALL_Z + 1.6]}
        rotation={[Math.PI / 2.1, 0, 0]}
        width={4.5}
        height={0.4}
        intensity={3}
        color="#fff3da"
      />
    </>
  )
}

export default function MuseumScene() {
  const camPos = useMemo(() => [0, 1.75, 3.7], [])

  return (
    <Canvas
      shadows={{ type: THREE.VSMShadowMap }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      camera={{ position: camPos, fov: 50, near: 0.1, far: 40 }}
    >
      <color attach="background" args={['#0c0a08']} />
      <fog attach="fog" args={['#0c0a08', 9, 22]} />
      <Lighting />
      <Suspense fallback={null}>
        <Environment files="/env/sculpture_exhibition_1k.hdr" environmentIntensity={0.35} />
        <Room />
      </Suspense>
      <CameraRig />
      <EffectComposer multisampling={0} enableNormalPass>
        <SSAO
          radius={0.28}
          intensity={26}
          luminanceInfluence={0.4}
          bias={0.025}
          worldDistanceThreshold={0.4}
          worldDistanceFalloff={0.15}
          worldProximityThreshold={1.2}
          worldProximityFalloff={1.2}
        />
        <Bloom
          luminanceThreshold={0.55}
          luminanceSmoothing={0.2}
          intensity={0.35}
          mipmapBlur
          radius={0.55}
          blendFunction={BlendFunction.SCREEN}
        />
      </EffectComposer>
    </Canvas>
  )
}
