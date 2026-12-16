import { beforeEach, describe, expect, it } from 'vitest'
import { useSimulationStore } from '../../src/store/simulationStore'

describe('Simulation playback state', () => {
  beforeEach(() => {
    useSimulationStore.getState().reset()
  })

  it('initializes at normal playback speed', () => {
    expect(useSimulationStore.getState().playbackSpeed).toBe(1)
  })

  it.each([0.25, 0.5, 1, 2, 4])('accepts playback speed %s', (speed) => {
    useSimulationStore.getState().setPlaybackSpeed(speed)

    expect(useSimulationStore.getState().playbackSpeed).toBe(speed)
  })

  it.each([0, -1, 5, NaN, Infinity])(
    'rejects invalid playback speed %s',
    (speed) => {
      expect(() =>
        useSimulationStore.getState().setPlaybackSpeed(speed),
      ).toThrow(RangeError)
    },
  )

  it('preserves playback when selecting another element', () => {
    useSimulationStore.getState().setPlaying(true)
    useSimulationStore.getState().selectElement(26)

    expect(useSimulationStore.getState().isPlaying).toBe(true)
  })

  it('pauses playback when switching simulation mode', () => {
    useSimulationStore.getState().setPlaying(true)
    useSimulationStore.getState().setMode('nucleus')

    expect(useSimulationStore.getState().isPlaying).toBe(false)
  })

  it('resets playback speed', () => {
    useSimulationStore.getState().setPlaybackSpeed(4)
    useSimulationStore.getState().reset()

    expect(useSimulationStore.getState().playbackSpeed).toBe(1)
  })
})
