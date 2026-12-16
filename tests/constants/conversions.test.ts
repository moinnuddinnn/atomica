import { describe, expect, it } from 'vitest'
import { PHYSICAL_CONSTANTS as C } from '../../src/engine/constants/physical'
import {
  electronVoltsToJoules,
  joulesToElectronVolts,
  metersToNanometers,
  nanometersToMeters,
  metersToAngstroms,
} from '../../src/engine/units/conversions'

describe('Physical constants', () => {
  it('uses the exact SI speed of light', () => {
    expect(C.SPEED_OF_LIGHT).toBe(299792458)
  })

  it('relates the reduced Planck constant to Planck constant', () => {
    expect(C.REDUCED_PLANCK_CONSTANT).toBe(C.PLANCK_CONSTANT / (2 * Math.PI))
  })
})

describe('Unit conversions', () => {
  it('converts electron volts to joules', () => {
    expect(electronVoltsToJoules(1)).toBe(1.602176634e-19)
  })

  it('converts joules to electron volts', () => {
    expect(joulesToElectronVolts(1.602176634e-19)).toBe(1)
  })

  it('preserves energy through round-trip conversion', () => {
    expect(joulesToElectronVolts(electronVoltsToJoules(13.6))).toBeCloseTo(
      13.6,
      12,
    )
  })

  it('converts meters to nanometers', () => {
    expect(metersToNanometers(1e-9)).toBeCloseTo(1, 12)
  })

  it('converts nanometers to meters', () => {
    expect(nanometersToMeters(10) / 1e-8).toBeCloseTo(1, 12)
  })

  it('converts meters to angstroms', () => {
    expect(metersToAngstroms(1e-10)).toBeCloseTo(1, 12)
  })
})
