import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, forwardRef, useImperativeHandle } from 'react'
import { Mesh, Group, Vector3 } from 'three'

export interface NeptuneHandle {
  setScale: (scale: number) => void
}

export const Neptune = forwardRef<NeptuneHandle>((_props, ref) => {
  const { scene } = useGLTF('/neptune.glb')
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<Group>(null)
  const scaleRef = useRef(0.1) // Start small

  useImperativeHandle(ref, () => ({
    setScale: (scale: number) => {
      scaleRef.current = scale
    },
  }))

  // Rotate the planet and animate scale
  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2
    }
    if (groupRef.current) {
      const targetScale = new Vector3(scaleRef.current, scaleRef.current, scaleRef.current)
      groupRef.current.scale.lerp(targetScale, 0.1)
    }
  })

  return (
    <group ref={groupRef} scale={[0.1, 0.1, 0.1]}>
      <primitive object={scene} ref={meshRef} />
    </group>
  )
})

Neptune.displayName = 'Neptune'

// Preload the model for better performance
useGLTF.preload('/neptune.glb')

