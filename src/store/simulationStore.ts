import { create } from 'zustand'
import { assertAtomicNumber } from '../engine/atomic/atomicNumber'
import type { SimulationMode } from '../types/simulation'

interface SimulationState {
  selectedAtomicNumber: number
  mode: SimulationMode

  isPlaying: boolean
  playbackSpeed: number

  selectElement: (atomicNumber: number) => void
  setMode: (mode: SimulationMode) => void
  setPlaying: (playing: boolean) => void
  setPlaybackSpeed: (speed: number) => void
  reset: () => void
}

const initialState = {
  selectedAtomicNumber: 1,
  mode: 'bohr' as SimulationMode,
  isPlaying: false,
  playbackSpeed: 1,
}

export const useSimulationStore = create<SimulationState>((set) => ({
  ...initialState,

  selectElement: (atomicNumber) => {
    assertAtomicNumber(atomicNumber)
    set({ selectedAtomicNumber: atomicNumber })
  },

  setMode: (mode) =>
    set((state) => ({
      mode,
      isPlaying: mode === state.mode ? state.isPlaying : false,
    })),

  setPlaying: (isPlaying) => set({ isPlaying }),

  setPlaybackSpeed: (playbackSpeed) => {
    if (
      !Number.isFinite(playbackSpeed) ||
      playbackSpeed < 0.25 ||
      playbackSpeed > 4
    ) {
      throw new RangeError('Invalid playback speed')
    }

    set({ playbackSpeed })
  },

  reset: () => set(initialState),
}))
