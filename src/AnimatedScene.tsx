import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { Neptune } from './Neptune'
import type { NeptuneHandle } from './Neptune'
import { Starfield } from './Starfield'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export interface AnimatedSceneHandle {
  scaleUpModel: () => void
}

export const AnimatedScene = forwardRef<AnimatedSceneHandle>((_props, ref) => {
  const { camera } = useThree()
  const cameraTarget = useRef(new THREE.Vector3(0, 0, 800))
  const modelPosition = useRef(new THREE.Vector3(0, 0, 0))
  const modelGroupRef = useRef<THREE.Group>(null)
  const neptuneRef = useRef<NeptuneHandle>(null)

  useImperativeHandle(ref, () => ({
    scaleUpModel: () => {
      if (neptuneRef.current) {
        neptuneRef.current.setScale(1)
      }
    },
  }))

  useEffect(() => {
    // Set initial positions
    camera.position.set(0, 0, 800)
    cameraTarget.current.set(0, 0, 800)
    modelPosition.current.set(0, 0, 0)

    // Hero section - centered, zoomed out
    gsap.to(cameraTarget.current, {
      x: 0,
      y: 0,
      z: 800,
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
      },
    })
    gsap.to(modelPosition.current, {
      x: 0,
      y: 0,
      z: 0,
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
      },
    })

    // About section - move planet to far right, camera follows
    gsap.to(cameraTarget.current, {
      x: 600,
      y: 200,
      z: 500,
      scrollTrigger: {
        trigger: '#about',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })
    gsap.to(modelPosition.current, {
      x: 800,
      y: 0,
      z: 0,
      scrollTrigger: {
        trigger: '#about',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })

    // Facts section - move planet to far left, zoom in
    gsap.to(cameraTarget.current, {
      x: -600,
      y: -200,
      z: 500,
      scrollTrigger: {
        trigger: '#facts',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })
    gsap.to(modelPosition.current, {
      x: -800,
      y: 0,
      z: 0,
      scrollTrigger: {
        trigger: '#facts',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })

    // Moons section - move planet to top right corner
    gsap.to(cameraTarget.current, {
      x: 500,
      y: 500,
      z: 600,
      scrollTrigger: {
        trigger: '#moons',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })
    gsap.to(modelPosition.current, {
      x: 600,
      y: 600,
      z: 0,
      scrollTrigger: {
        trigger: '#moons',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })

    // Exploration section - move planet to bottom left, zoom out more
    gsap.to(cameraTarget.current, {
      x: -500,
      y: -500,
      z: 1000,
      scrollTrigger: {
        trigger: '#exploration',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })
    gsap.to(modelPosition.current, {
      x: -600,
      y: -600,
      z: 0,
      scrollTrigger: {
        trigger: '#exploration',
        start: 'top center',
        end: 'bottom center',
        scrub: 1.2,
      },
    })

    // Footer - return to center
    gsap.to(cameraTarget.current, {
      x: 0,
      y: 0,
      z: 800,
      scrollTrigger: {
        trigger: '.footer',
        start: 'top center',
        end: 'bottom top',
        scrub: 1.2,
      },
    })
    gsap.to(modelPosition.current, {
      x: 0,
      y: 0,
      z: 0,
      scrollTrigger: {
        trigger: '.footer',
        start: 'top center',
        end: 'bottom top',
        scrub: 1.2,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [camera])

  // Smoothly interpolate camera and model positions
  useFrame(() => {
    camera.position.lerp(cameraTarget.current, 0.15)
    camera.lookAt(modelPosition.current)
    
    if (modelGroupRef.current) {
      modelGroupRef.current.position.lerp(modelPosition.current, 0.15)
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 800]} />
      <Starfield />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#00d4ff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#4169e1" />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#8b00ff" distance={1000} />
      <pointLight position={[20, 20, 20]} intensity={0.3} color="#00d4ff" distance={800} />
      <group ref={modelGroupRef}>
        <Neptune ref={neptuneRef} />
      </group>
    </>
  )
})

AnimatedScene.displayName = 'AnimatedScene'

