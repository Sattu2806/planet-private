import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!progressRef.current) return

    ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (progressRef.current) {
          const progress = self.progress * 100
          progressRef.current.style.width = `${progress}%`
        }
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars?.start === 'top top' && trigger.vars?.end === 'bottom bottom') {
          trigger.kill()
        }
      })
    }
  }, [])

  return (
    <div className="scroll-progress-container">
      <div ref={progressRef} className="scroll-progress-bar"></div>
    </div>
  )
}

