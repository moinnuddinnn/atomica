import { PHYSICAL_CONSTANTS as C } from '../constants/physical'
import { assertAtomicNumber } from '../atomic/atomicNumber'
import { assertPrincipalQuantumNumber } from './quantumNumbers'
import { joulesToElectronVolts, metersToNanometers } from '../units/conversions'

export function hydrogenicEnergyEV(atomicNumber: number, n: number): number {
  assertAtomicNumber(atomicNumber)
  assertPrincipalQuantumNumber(n)

  return joulesToElectronVolts(
    (-C.RYDBERG_ENERGY_J * atomicNumber ** 2) / n ** 2,
  )
}

export function bohrRadiusMeters(atomicNumber: number, n: number): number {
  assertAtomicNumber(atomicNumber)
  assertPrincipalQuantumNumber(n)

  return (C.BOHR_RADIUS * n ** 2) / atomicNumber
}

export interface PhotonTransition {
  kind: 'absorption' | 'emission'
  energyJ: number
  energyEV: number
  frequencyHz: number
  wavelengthNm: number
}

export function hydrogenicTransition(
  atomicNumber: number,
  initialN: number,
  finalN: number,
): PhotonTransition {
  assertAtomicNumber(atomicNumber)
  assertPrincipalQuantumNumber(initialN)
  assertPrincipalQuantumNumber(finalN)

  if (initialN === finalN) {
    throw new RangeError('Energy levels must be different')
  }

  // Factorized difference avoids cancellation for nearby levels.
  const difference =
    (Math.abs(finalN - initialN) * (finalN + initialN)) /
    (initialN ** 2 * finalN ** 2)

  const energyJ = C.RYDBERG_ENERGY_J * atomicNumber ** 2 * difference

  const frequencyHz = energyJ / C.PLANCK_CONSTANT

  return {
    kind: finalN > initialN ? 'absorption' : 'emission',
    energyJ,
    energyEV: joulesToElectronVolts(energyJ),
    frequencyHz,
    wavelengthNm: metersToNanometers(C.SPEED_OF_LIGHT / frequencyHz),
  }
}
