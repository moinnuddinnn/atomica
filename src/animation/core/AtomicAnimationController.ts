import { animate } from 'animejs'
import type { Object3D } from 'three'

interface OrbitAnimation {
  orbit: Object3D
  phase: { angle: number }
  animation: ReturnType<typeof animate>
}

export class AtomicAnimationController {
  private readonly entries: OrbitAnimation[] = []
  private disposed = false

  constructor(model: Object3D) {
    model.traverse((object) => {
      if (!object.name.startsWith('electron-orbit-')) {
        return
      }

      const shellNumber = Number(object.name.replace('electron-orbit-', ''))

      const phase = { angle: 0 }

      const duration = 2400 + (shellNumber - 1) * 850

      const animation = animate(phase, {
        angle: [0, Math.PI * 2],
        duration,
        ease: 'linear',
        autoplay: false,
        loop: true,

        onUpdate: () => {
          object.rotation.y = phase.angle
        },
      })

      this.entries.push({
        orbit: object,
        phase,
        animation,
      })
    })
  }

  get orbitCount(): number {
    return this.entries.length
  }

  setPlaying(playing: boolean): void {
    if (this.disposed) return

    for (const entry of this.entries) {
      if (playing) {
        entry.animation.play()
      } else {
        entry.animation.pause()
      }
    }
  }

  setSpeed(speed: number): void {
    if (!Number.isFinite(speed) || speed < 0.25 || speed > 4) {
      throw new RangeError('Animation speed must be between 0.25 and 4')
    }

    if (this.disposed) return

    for (const entry of this.entries) {
      entry.animation.speed = speed
    }
  }

  seek(milliseconds: number): void {
    if (this.disposed) return

    if (!Number.isFinite(milliseconds) || milliseconds < 0) {
      throw new RangeError('Invalid animation time')
    }

    for (const entry of this.entries) {
      entry.animation.seek(milliseconds, true)
      entry.orbit.rotation.y = entry.phase.angle
    }
  }

  reset(): void {
    if (this.disposed) return

    this.setPlaying(false)
    this.seek(0)

    for (const entry of this.entries) {
      entry.orbit.rotation.y = 0
    }
  }

  dispose(): void {
    if (this.disposed) return

    for (const entry of this.entries) {
      entry.animation.cancel()
    }

    this.entries.length = 0
    this.disposed = true
  }
}
