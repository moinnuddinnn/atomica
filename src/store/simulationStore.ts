import { create } from 'zustand'
import { assertAtomicNumber } from '../engine/atomic/atomicNumber'
import type { SimulationMode } from '../types/simulation'

interface SimulationState {
  selectedAtomicNumber: number
  mode: SimulationMode
  isPlaying: boolean

  selectElement: (atomicNumber: number) => void
  setMode: (mode: SimulationMode) => void
  setPlaying: (playing: boolean) => void
  reset: () => void
}

const initialState = {
  selectedAtomicNumber: 1,
  mode: 'bohr' as SimulationMode,
  isPlaying: false,
}

export const useSimulationStore = create<SimulationState>((set) => ({
  ...initialState,

  selectElement: (atomicNumber) => {
    assertAtomicNumber(atomicNumber)
    set({ selectedAtomicNumber: atomicNumber })
  },

  setMode: (mode) => set({ mode }),

  setPlaying: (isPlaying) => set({ isPlaying }),

  reset: () => set(initialState),
}))
