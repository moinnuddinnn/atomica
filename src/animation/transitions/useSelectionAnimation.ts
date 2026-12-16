import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

export function useSelectionAnimation(atomicNumber: number) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = ref.current

    if (!target) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const animation = animate(target, {
      opacity: [0.45, 1],
      y: [8, 0],
      duration: 300,
    })

    return () => {
      animation.revert()
    }
  }, [atomicNumber])

  return ref
}
