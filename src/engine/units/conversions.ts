import { PHYSICAL_CONSTANTS } from '../constants/physical'

export function electronVoltsToJoules(value: number): number {
  return value * PHYSICAL_CONSTANTS.ELEMENTARY_CHARGE
}

export function joulesToElectronVolts(value: number): number {
  return value / PHYSICAL_CONSTANTS.ELEMENTARY_CHARGE
}

export function metersToNanometers(value: number): number {
  return value * 1e9
}

export function nanometersToMeters(value: number): number {
  return value * 1e-9
}

export function metersToAngstroms(value: number): number {
  return value * 1e10
}
