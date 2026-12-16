import { mkdir, writeFile } from 'node:fs/promises'

const revision = 'a4859536499c2cb7ddf2666d8273e4ec98084d0a'

const sourceURL =
  `https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/${revision}/PeriodicTableJSON.json`

// CIAAW 2024 abridged standard atomic weights.
// Elements without a standard atomic weight are omitted.
const weights = {
  1: 1.0080, 2: 4.0026, 3: 6.94, 4: 9.0122,
  5: 10.81, 6: 12.011, 7: 14.007, 8: 15.999,
  9: 18.998, 10: 20.180, 11: 22.990, 12: 24.305,
  13: 26.982, 14: 28.085, 15: 30.974, 16: 32.06,
  17: 35.45, 18: 39.95, 19: 39.098, 20: 40.078,
  21: 44.956, 22: 47.867, 23: 50.942, 24: 51.996,
  25: 54.938, 26: 55.845, 27: 58.933, 28: 58.693,
  29: 63.546, 30: 65.38, 31: 69.723, 32: 72.630,
  33: 74.922, 34: 78.971, 35: 79.904, 36: 83.798,
  37: 85.468, 38: 87.62, 39: 88.906, 40: 91.222,
  41: 92.906, 42: 95.95,
  44: 101.07, 45: 102.91, 46: 106.42, 47: 107.87,
  48: 112.41, 49: 114.82, 50: 118.71, 51: 121.76,
  52: 127.60, 53: 126.90, 54: 131.29, 55: 132.91,
  56: 137.33, 57: 138.91, 58: 140.12, 59: 140.91,
  60: 144.24,
  62: 150.36, 63: 151.96, 64: 157.25, 65: 158.93,
  66: 162.50, 67: 164.93, 68: 167.26, 69: 168.93,
  70: 173.05, 71: 174.97, 72: 178.49, 73: 180.95,
  74: 183.84, 75: 186.21, 76: 190.23, 77: 192.22,
  78: 195.08, 79: 196.97, 80: 200.59, 81: 204.38,
  82: 207.2, 83: 208.98,
  90: 232.04, 91: 231.04, 92: 238.03,
}

const categoryMap = {
  'alkali metal': 'alkali-metal',
  'alkaline earth metal': 'alkaline-earth-metal',
  'transition metal': 'transition-metal',
  'post-transition metal': 'post-transition-metal',
  metalloid: 'metalloid',
  'diatomic nonmetal': 'nonmetal',
  'polyatomic nonmetal': 'nonmetal',
  'noble gas': 'noble-gas',
  lanthanide: 'lanthanide',
  actinide: 'actinide',
}

function normalizeCategory(element) {
  if (element.category.startsWith('unknown')) {
    return 'unknown'
  }

  if (element.group === 17) {
    return 'halogen'
  }

  return categoryMap[element.category] ?? 'unknown'
}

function finiteOrNull(value) {
  return Number.isFinite(value) ? value : null
}

console.log('Downloading periodic table dataset...')

const response = await fetch(sourceURL)

if (!response.ok) {
  throw new Error(`Dataset download failed: ${response.status}`)
}

const raw = await response.json()

const elements = raw.elements
  .filter((element) => element.number >= 1 && element.number <= 118)
  .sort((a, b) => a.number - b.number)
  .map((element) => {
    const configuration = element.electron_configuration_semantic

    const isDetachedSeries =
      element.category === 'lanthanide' ||
      element.category === 'actinide'

    return {
      atomicNumber: element.number,
      symbol: element.symbol,
      name: element.name,

      atomicWeight: weights[element.number] ?? null,

      period: element.period,

      group: isDetachedSeries ? null : element.group,

      category: normalizeCategory(element),
      block: element.block,

      position: {
        column: element.xpos,
        row: element.ypos,
      },

      electronConfiguration:
        configuration?.replace(/^\*/, '').trim() ?? null,

      fullElectronConfiguration:
        element.electron_configuration ?? null,

      electronShells: element.shells ?? null,

      configurationStatus: configuration?.startsWith('*')
        ? 'predicted'
        : 'not-flagged',

      electronegativity:
        finiteOrNull(element.electronegativity_pauling),

      firstIonizationEnergyKJMol:
        finiteOrNull(element.ionization_energies?.[0]),

      sourceCategory: element.category,
      source: element.source,
    }
  })

if (elements.length !== 118) {
  throw new Error(`Expected 118 elements, received ${elements.length}`)
}

const symbols = new Set()
const positions = new Set()

for (const [index, element] of elements.entries()) {
  if (element.atomicNumber !== index + 1) {
    throw new Error('Invalid atomic number sequence')
  }

  if (symbols.has(element.symbol)) {
    throw new Error(`Duplicate symbol: ${element.symbol}`)
  }

  symbols.add(element.symbol)

  const position =
    `${element.position.column},${element.position.row}`

  if (positions.has(position)) {
    throw new Error(`Duplicate grid position: ${position}`)
  }

  positions.add(position)

  const electronCount =
    element.electronShells?.reduce((sum, count) => sum + count, 0)

  if (electronCount !== element.atomicNumber) {
    throw new Error(
      `Invalid electron shell population: ${element.symbol}`,
    )
  }

  if (!['s', 'p', 'd', 'f'].includes(element.block)) {
    throw new Error(`Invalid electron block: ${element.symbol}`)
  }
}

const output = `/**
 * ATOMICA periodic table database.
 *
 * GENERATED FILE - do not edit manually.
 *
 * Adapted from Bowserinator/Periodic-Table-JSON.
 * Revision: ${revision}
 * Dataset license: CC BY-SA 3.0
 * https://creativecommons.org/licenses/by-sa/3.0/
 *
 * Atomic weights: CIAAW 2024 abridged values.
 * https://www.ciaaw.org/abridged-atomic-weights.htm
 */

import type { PeriodicElement } from '../../types/periodicTable'

export const ELEMENTS: readonly PeriodicElement[] =
${JSON.stringify(elements, null, 2)}
`

await mkdir('src/data/elements', { recursive: true })

await writeFile(
  'src/data/elements/elements.ts',
  output,
  'utf8',
)

console.log('SUCCESS: Imported all 118 elements.')
console.log('Validated atomic numbers, symbols, positions and shells.')
console.log('Database: src/data/elements/elements.ts')
