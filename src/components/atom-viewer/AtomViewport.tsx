import { useEffect, useRef, useState } from 'react'

import type { PeriodicElement } from '../../types/periodicTable'

import { SceneManager } from '../../rendering/core/SceneManager'

import { AtomicAnimationController } from '../../animation/core/AtomicAnimationController'

import { useSimulationStore } from '../../store/simulationStore'

import {
  createAtomicPreview,
  type PreviewMode,
} from '../../rendering/geometry/atomicPreview'

import { createHydrogenicPreview } from '../../rendering/geometry/hydrogenicPreview'

interface AtomViewportProps {
  element: PeriodicElement
  mode: PreviewMode
  hydrogenicLevel?: number
}

type RendererStatus = 'loading' | 'ready' | 'unavailable'

export default function AtomViewport({
  element,
  mode,
  hydrogenicLevel,
}: AtomViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const managerRef = useRef<SceneManager | null>(null)

  const animationRef = useRef<AtomicAnimationController | null>(null)

  const [status, setStatus] = useState<RendererStatus>('loading')

  const [autoRotate, setAutoRotate] = useState(false)

  const isPlaying = useSimulationStore((state) => state.isPlaying)

  const playbackSpeed = useSimulationStore((state) => state.playbackSpeed)

  const setPlaying = useSimulationStore((state) => state.setPlaying)

  const setPlaybackSpeed = useSimulationStore((state) => state.setPlaybackSpeed)

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    let nextStatus: RendererStatus = 'ready'

    try {
      managerRef.current = new SceneManager(container)
    } catch (error) {
      console.warn('WebGL initialization failed:', error)

      nextStatus = 'unavailable'
    }

    const frame = requestAnimationFrame(() => {
      setStatus(nextStatus)
    })

    return () => {
      cancelAnimationFrame(frame)

      animationRef.current?.dispose()
      animationRef.current = null

      managerRef.current?.dispose()
      managerRef.current = null
    }
  }, [])

  useEffect(() => {
    const manager = managerRef.current

    if (!manager) return

    const preview =
      mode === 'bohr' && hydrogenicLevel !== undefined
        ? createHydrogenicPreview(element.atomicNumber, hydrogenicLevel)
        : createAtomicPreview(element, mode)

    manager.setModel(preview.object, preview.radius)

    const controller = new AtomicAnimationController(preview.object)

    animationRef.current = controller

    return () => {
      controller.dispose()

      if (animationRef.current === controller) {
        animationRef.current = null
      }
    }
  }, [element, mode, hydrogenicLevel])

  useEffect(() => {
    const controller = animationRef.current

    if (!controller) return

    controller.setSpeed(playbackSpeed)
    controller.setPlaying(mode === 'bohr' && isPlaying)
  }, [element, mode, hydrogenicLevel, isPlaying, playbackSpeed])

  useEffect(() => {
    managerRef.current?.setAutoRotate(autoRotate)
  }, [autoRotate])

  function resetAnimation() {
    animationRef.current?.reset()
    setPlaying(false)
  }

  const playbackDisabled = status !== 'ready' || mode !== 'bohr'

  return (
    <div className="atom-viewer">
      <div
        className="simulation-viewport atom-viewport"
        data-testid="atom-viewport"
        data-renderer={status}
      >
        <div ref={containerRef} className="three-container" />

        <div className="viewport-overlay">
          <span className="eyebrow">
            {element.symbol} / Z = {element.atomicNumber}
          </span>

          <span className="viewport-badge">
            {status === 'ready'
              ? 'WEBGL ACTIVE'
              : status === 'loading'
                ? 'INITIALIZING'
                : 'WEBGL UNAVAILABLE'}
          </span>
        </div>

        {status === 'unavailable' && (
          <div className="viewport-fallback">
            <strong>{element.symbol}</strong>

            <p>3D rendering is unavailable on this device.</p>

            <small>Element information remains accessible.</small>
          </div>
        )}

        <div className="viewport-caption">
          <span data-testid="preview-caption">
            {element.name} ·{' '}
            {mode === 'bohr'
              ? hydrogenicLevel !== undefined
                ? `Hydrogenic Bohr model · n = ${hydrogenicLevel}`
                : 'Illustrative shell model'
              : 'Symbolic nucleus preview'}
          </span>

          <span>NOT TO SCALE</span>
        </div>
      </div>

      <div className="playback-panel">
        <div className="playback-heading">
          <span className="eyebrow">ANIMATION CONTROL</span>

          <span
            className={`playback-status ${
              isPlaying && !playbackDisabled ? 'playing' : ''
            }`}
            aria-live="polite"
          >
            {playbackDisabled
              ? 'UNAVAILABLE'
              : isPlaying
                ? 'PLAYING'
                : 'PAUSED'}
          </span>
        </div>

        <div className="playback-controls">
          <button
            className="playback-button primary-playback"
            disabled={playbackDisabled}
            aria-pressed={isPlaying && !playbackDisabled}
            onClick={() => setPlaying(!isPlaying)}
          >
            {isPlaying && !playbackDisabled
              ? 'Ⅱ Pause electrons'
              : '▶ Play electrons'}
          </button>

          <button
            className="playback-button"
            disabled={playbackDisabled}
            onClick={resetAnimation}
          >
            Reset animation
          </button>

          <label className="speed-control">
            <span>Animation speed</span>

            <select
              aria-label="Animation speed"
              value={playbackSpeed}
              disabled={playbackDisabled}
              onChange={(event) => setPlaybackSpeed(Number(event.target.value))}
            >
              <option value={0.25}>0.25×</option>
              <option value={0.5}>0.5×</option>
              <option value={1}>1×</option>
              <option value={1.5}>1.5×</option>
              <option value={2}>2×</option>
              <option value={3}>3×</option>
              <option value={4}>4×</option>
            </select>
          </label>
        </div>

        <p className="scientific-disclaimer">
          Electron motion is illustrative. Animation speed does not represent
          physical time.
        </p>
      </div>

      <div className="viewport-controls">
        <button
          className="mode-button"
          disabled={status !== 'ready'}
          aria-pressed={autoRotate}
          onClick={() => setAutoRotate(!autoRotate)}
        >
          Auto rotate
        </button>

        <button
          className="mode-button"
          disabled={status !== 'ready'}
          onClick={() => managerRef.current?.resetCamera()}
        >
          Reset camera
        </button>

        <small>Drag to rotate · Scroll to zoom · Right-drag to pan</small>
      </div>
    </div>
  )
}
