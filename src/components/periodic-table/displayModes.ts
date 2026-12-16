import type { PeriodicElement } from '../../types/periodicTable'
import { FAMILY_PALETTE } from './palette'

export type DisplayMode =
  'family' | 'atomic-weight' | 'electronegativity' | 'ionization-energy'

export const DISPLAY_MODES: Record<DisplayMode, string> = {
  family: 'Chemical family',
  'atomic-weight': 'Atomic weight',
  electronegativity: 'Electronegativity',
  'ionization-energy': 'First ionization energy',
}

const ranges = {
  'atomic-weight': 240,
  electronegativity: 4,
  'ionization-energy': 2400,
}

export function getPropertyValue(
  element: PeriodicElement,
  mode: Exclude<DisplayMode, 'family'>,
): number | null {
  switch (mode) {
    case 'atomic-weight':
      return element.atomicWeight
    case 'electronegativity':
      return element.electronegativity
    case 'ionization-energy':
      return element.firstIonizationEnergyKJMol
  }
}

export function getElementColor(
  element: PeriodicElement,
  mode: DisplayMode,
): string {
  if (mode === 'family') {
    return FAMILY_PALETTE[element.category].color
  }

  const value = getPropertyValue(element, mode)

  if (value === null) {
    return '#64748b'
  }

  const normalized = Math.min(Math.max(value / ranges[mode], 0), 1)

  const hue = 220 - normalized * 210

  return `hsl(${hue}, 85%, 68%)`
}
