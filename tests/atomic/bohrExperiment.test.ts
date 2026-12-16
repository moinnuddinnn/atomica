import { describe, expect, it } from 'vitest'

import {
  BOHR_LEVELS,
  supportsBohrExperiment,
  getBohrLevel,
  getBohrTransition,
} from '../../src/engine/atomic/bohrExperiment'

describe('Mathematical Bohr laboratory', () => {
  it.each([1, 2, 3, 6, 10])('supports nuclear charge %i', (z) => {
    expect(supportsBohrExperiment(z)).toBe(true)
  })

  it.each([0, -1, 11, 118, 1.5, NaN, Infinity])(
    'rejects unsupported nuclear charge %s',
    (z) => {
      expect(supportsBohrExperiment(z)).toBe(false)

      expect(() => getBohrLevel(z, 1)).toThrow(RangeError)
    },
  )

  it.each([0, -1, 5, 1.5, NaN])('rejects unsupported energy level %s', (n) => {
    expect(() => getBohrLevel(1, n)).toThrow(RangeError)
  })

  it('calculates the hydrogen ground state', () => {
    const state = getBohrLevel(1, 1)

    expect(state.electrons).toBe(1)
    expect(state.charge).toBe(0)
    expect(state.radiusNm).toBeCloseTo(0.0529177, 7)
    expect(state.energyEV).toBeCloseTo(-13.605693, 5)
  })

  it('calculates a helium cation', () => {
    const state = getBohrLevel(2, 1)

    expect(state.electrons).toBe(1)
    expect(state.charge).toBe(1)
    expect(state.energyEV).toBeCloseTo(-54.42277, 4)
  })

  it('calculates a lithium dication', () => {
    expect(getBohrLevel(3, 1).charge).toBe(2)
  })

  it.each(BOHR_LEVELS)('obeys quadratic radius scaling for n=%i', (n) => {
    const ground = getBohrLevel(1, 1)
    const excited = getBohrLevel(1, n)

    expect(excited.radiusMeters / ground.radiusMeters).toBeCloseTo(n ** 2, 12)
  })

  it('calculates photon absorption', () => {
    const result = getBohrTransition(1, 1, 2)

    expect(result.kind).toBe('absorption')
    expect(result.initial.principalQuantumNumber).toBe(1)
    expect(result.final.principalQuantumNumber).toBe(2)
    expect(result.energyEV).toBeCloseTo(10.20427, 4)
  })

  it('calculates Balmer-alpha emission', () => {
    const result = getBohrTransition(1, 3, 2)

    expect(result.kind).toBe('emission')
    expect(result.wavelengthNm).toBeCloseTo(656.11, 1)
  })

  it('preserves transition energy in both directions', () => {
    const absorption = getBohrTransition(1, 2, 3)
    const emission = getBohrTransition(1, 3, 2)

    expect(absorption.energyJ).toBe(emission.energyJ)
  })

  it('rejects transitions between identical levels', () => {
    expect(() => getBohrTransition(1, 2, 2)).toThrow(RangeError)
  })
})
