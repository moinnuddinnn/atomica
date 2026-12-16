import { beforeEach, describe, expect, it } from 'vitest'
import { useSimulationStore } from '../../src/store/simulationStore'

describe('Simulation store', () => {
  beforeEach(() => {
    useSimulationStore.getState().reset()
  })

  it('initializes with hydrogen', () => {
    expect(useSimulationStore.getState().selectedAtomicNumber).toBe(1)
  })

  it('selects an element', () => {
    useSimulationStore.getState().selectElement(8)

    expect(useSimulationStore.getState().selectedAtomicNumber).toBe(8)
  })

  it('changes the simulation mode', () => {
    useSimulationStore.getState().setMode('orbital')

    expect(useSimulationStore.getState().mode).toBe('orbital')
  })

  it('controls playback', () => {
    useSimulationStore.getState().setPlaying(true)

    expect(useSimulationStore.getState().isPlaying).toBe(true)
  })

  it('rejects invalid atomic numbers', () => {
    expect(() => useSimulationStore.getState().selectElement(119)).toThrow(
      RangeError,
    )
  })

  it('resets simulation state', () => {
    useSimulationStore.getState().selectElement(26)
    useSimulationStore.getState().setMode('nucleus')
    useSimulationStore.getState().setPlaying(true)

    useSimulationStore.getState().reset()

    const state = useSimulationStore.getState()

    expect(state.selectedAtomicNumber).toBe(1)
    expect(state.mode).toBe('bohr')
    expect(state.isPlaying).toBe(false)
  })
})
