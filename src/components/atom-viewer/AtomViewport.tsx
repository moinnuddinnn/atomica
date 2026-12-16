import { useEffect, useRef, useState } from 'react'

import type { PeriodicElement } from '../../types/periodicTable'

import { SceneManager } from '../../rendering/core/SceneManager'

import {
  createAtomicPreview,
  type PreviewMode,
} from '../../rendering/geometry/atomicPreview'

interface AtomViewportProps {
  element: PeriodicElement
  mode: PreviewMode
}

type RendererStatus = 'loading' | 'ready' | 'unavailable'

export default function AtomViewport({ element, mode }: AtomViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const managerRef = useRef<SceneManager | null>(null)

  const [status, setStatus] = useState<RendererStatus>('loading')

  const [autoRotate, setAutoRotate] = useState(false)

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

      managerRef.current?.dispose()

      managerRef.current = null
    }
  }, [])

  useEffect(() => {
    const manager = managerRef.current

    if (!manager) return

    const preview = createAtomicPreview(element, mode)

    manager.setModel(preview.object, preview.radius)
  }, [element, mode])

  useEffect(() => {
    managerRef.current?.setAutoRotate(autoRotate)
  }, [autoRotate])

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
              ? 'Illustrative shell model'
              : 'Symbolic nucleus preview'}
          </span>

          <span>NOT TO SCALE</span>
        </div>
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
