import type { AtomicComposition, AtomicProperties } from '../../types/atomic'

import { assertAtomicNumber } from './atomicNumber'
import { calculateCharge } from './charge'

function assertParticleCount(value: number): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError('Invalid particle count')
  }
}

export function calculateAtomicProperties(
  composition: AtomicComposition,
): AtomicProperties {
  const { protons, neutrons, electrons } = composition

  assertAtomicNumber(protons)
  assertParticleCount(neutrons)
  assertParticleCount(electrons)

  const massNumber = protons + neutrons

  if (!Number.isSafeInteger(massNumber)) {
    throw new RangeError('Mass number exceeds numerical limits')
  }

  return {
    protons,
    neutrons,
    electrons,
    atomicNumber: protons,
    massNumber,
    charge: calculateCharge(protons, electrons),
  }
}
