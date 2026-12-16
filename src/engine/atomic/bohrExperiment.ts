import {
  hydrogenicEnergyEV,
  bohrRadiusMeters,
  hydrogenicTransition,
} from '../quantum/hydrogenic'

export const BOHR_LEVELS = [1, 2, 3, 4] as const

export const MAX_BOHR_ATOMIC_NUMBER = 10

export function supportsBohrExperiment(z: number): boolean {
  return Number.isInteger(z) && z >= 1 && z <= MAX_BOHR_ATOMIC_NUMBER
}

export function getBohrLevel(z: number, n: number) {
  if (!supportsBohrExperiment(z)) {
    throw new RangeError('Unsupported nuclear charge')
  }

  if (!BOHR_LEVELS.some((level) => level === n)) {
    throw new RangeError('Unsupported energy level')
  }

  const radiusMeters = bohrRadiusMeters(z, n)

  return {
    atomicNumber: z,
    electrons: 1,
    charge: z - 1,
    principalQuantumNumber: n,
    radiusMeters,
    radiusNm: radiusMeters * 1e9,
    energyEV: hydrogenicEnergyEV(z, n),
  }
}

export function getBohrTransition(z: number, initialN: number, finalN: number) {
  const initial = getBohrLevel(z, initialN)
  const final = getBohrLevel(z, finalN)

  return {
    initial,
    final,
    ...hydrogenicTransition(z, initialN, finalN),
  }
}
