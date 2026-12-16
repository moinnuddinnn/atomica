import { describe, expect, it } from 'vitest'
import { assertQuantumNumbers } from '../../src/engine/quantum/quantumNumbers'

describe('Quantum numbers', () => {
  it.each([
    { n: 1, l: 0, m: 0 },
    { n: 2, l: 1, m: 1 },
    { n: 2, l: 1, m: -1 },
    { n: 3, l: 2, m: 0 },
    { n: 4, l: 3, m: -3 },
  ])('accepts valid state %o', (state) => {
    expect(() => assertQuantumNumbers(state)).not.toThrow()
  })

  it.each([
    { n: 0, l: 0, m: 0 },
    { n: 1.5, l: 0, m: 0 },
    { n: 1, l: 1, m: 0 },
    { n: 2, l: -1, m: 0 },
    { n: 2, l: 0.5, m: 0 },
    { n: 2, l: 1, m: 2 },
    { n: 2, l: 1, m: -2 },
    { n: 2, l: 1, m: 0.5 },
  ])('rejects invalid state %o', (state) => {
    expect(() => assertQuantumNumbers(state)).toThrow(RangeError)
  })
})
