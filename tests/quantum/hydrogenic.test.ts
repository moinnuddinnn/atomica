import { describe, expect, it } from 'vitest'
import {
  hydrogenicEnergyEV,
  bohrRadiusMeters,
  hydrogenicTransition,
} from '../../src/engine/quantum/hydrogenic'

describe('Hydrogenic energy levels', () => {
  it('calculates hydrogen ground state energy', () => {
    expect(hydrogenicEnergyEV(1, 1)).toBeCloseTo(-13.605693, 5)
  })

  it('calculates the first excited state', () => {
    expect(hydrogenicEnergyEV(1, 2)).toBeCloseTo(-3.401423, 5)
  })

  it('obeys inverse-square principal quantum number scaling', () => {
    expect(hydrogenicEnergyEV(1, 2) / hydrogenicEnergyEV(1, 1)).toBeCloseTo(
      0.25,
      12,
    )
  })

  it('obeys nuclear charge squared scaling', () => {
    expect(hydrogenicEnergyEV(2, 1) / hydrogenicEnergyEV(1, 1)).toBeCloseTo(
      4,
      12,
    )
  })
})

describe('Bohr radii', () => {
  it('calculates the hydrogen ground state radius', () => {
    expect(bohrRadiusMeters(1, 1) / 1e-11).toBeCloseTo(5.29177210544, 10)
  })

  it('scales quadratically with n', () => {
    expect(bohrRadiusMeters(1, 2) / bohrRadiusMeters(1, 1)).toBeCloseTo(4, 12)
  })

  it('scales inversely with nuclear charge', () => {
    expect(bohrRadiusMeters(2, 1) / bohrRadiusMeters(1, 1)).toBeCloseTo(0.5, 12)
  })
})

describe('Photon transitions', () => {
  it('calculates the Lyman-alpha emission', () => {
    const result = hydrogenicTransition(1, 2, 1)

    expect(result.kind).toBe('emission')
    expect(result.energyEV).toBeCloseTo(10.20427, 4)
    expect(result.wavelengthNm).toBeCloseTo(121.5, 0)
  })

  it('calculates the H-alpha emission', () => {
    const result = hydrogenicTransition(1, 3, 2)

    expect(result.kind).toBe('emission')
    expect(result.wavelengthNm).toBeCloseTo(656.1, 0)
  })

  it('calculates absorption', () => {
    const result = hydrogenicTransition(1, 1, 2)

    expect(result.kind).toBe('absorption')
    expect(result.frequencyHz).toBeGreaterThan(0)
  })

  it('preserves photon energy when reversing a transition', () => {
    const emission = hydrogenicTransition(1, 3, 2)
    const absorption = hydrogenicTransition(1, 2, 3)

    expect(emission.energyEV).toBe(absorption.energyEV)
    expect(emission.wavelengthNm).toBe(absorption.wavelengthNm)
  })

  it('rejects transitions between identical levels', () => {
    expect(() => hydrogenicTransition(1, 2, 2)).toThrow(RangeError)
  })
})
