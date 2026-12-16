export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown'

export interface Element {
  readonly atomicNumber: number
  readonly symbol: string
  readonly name: string
  readonly atomicWeight: number | null
  readonly period: number
  readonly group: number | null
  readonly category: ElementCategory
  readonly electronConfiguration: string | null
  readonly electronShells: readonly number[] | null
}

export interface Isotope {
  readonly atomicNumber: number
  readonly massNumber: number
  readonly isotopicMass: number | null
  readonly stable: boolean | null
  readonly halfLifeSeconds: number | null
}

export interface AtomicComposition {
  readonly protons: number
  readonly neutrons: number
  readonly electrons: number
}

export interface AtomicProperties extends AtomicComposition {
  readonly atomicNumber: number
  readonly massNumber: number
  readonly charge: number
}

export interface QuantumNumbers {
  readonly n: number
  readonly l: number
  readonly m: number
}

export type SpinProjection = -0.5 | 0.5
