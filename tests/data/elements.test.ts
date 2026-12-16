import { describe, expect, it } from 'vitest'

import {
  ELEMENTS,
  getElementByAtomicNumber,
  getElementBySymbol,
  getElementByName,
  searchElements,
  getElementsByCategory,
  getElementsByGroup,
  getElementsByPeriod,
  getElementsByBlock,
} from '../../src/data/elements'

describe('Periodic table integrity', () => {
  it('contains exactly 118 elements', () => {
    expect(ELEMENTS).toHaveLength(118)
  })

  it('contains sequential atomic numbers', () => {
    expect(ELEMENTS.map((element) => element.atomicNumber)).toEqual(
      Array.from({ length: 118 }, (_, index) => index + 1),
    )
  })

  it('contains unique chemical symbols', () => {
    const symbols = ELEMENTS.map((element) => element.symbol)

    expect(new Set(symbols).size).toBe(118)
  })

  it('contains unique grid positions', () => {
    const positions = ELEMENTS.map(
      (element) => `${element.position.column},${element.position.row}`,
    )

    expect(new Set(positions).size).toBe(118)
  })

  it.each(ELEMENTS)(
    '$symbol has a valid neutral electron population',
    (element) => {
      const shells = element.electronShells ?? []

      expect(shells.length).toBeGreaterThan(0)

      expect(shells.reduce((sum, count) => sum + count, 0)).toBe(
        element.atomicNumber,
      )

      shells.forEach((count, index) => {
        expect(Number.isInteger(count)).toBe(true)
        expect(count).toBeGreaterThanOrEqual(0)
        expect(count).toBeLessThanOrEqual(2 * (index + 1) ** 2)
      })
    },
  )

  it.each(ELEMENTS)(
    '$symbol has a consistent full electron configuration',
    (element) => {
      const configuration = element.fullElectronConfiguration ?? ''

      const orbitals = [...configuration.matchAll(/(\d+)([spdf])(\d+)/g)]

      const electronCount = orbitals.reduce(
        (sum, orbital) => sum + Number(orbital[3]),
        0,
      )

      expect(electronCount).toBe(element.atomicNumber)
    },
  )

  it.each(ELEMENTS)(
    '$symbol has a valid periodic table position',
    (element) => {
      expect(element.period).toBeGreaterThanOrEqual(1)
      expect(element.period).toBeLessThanOrEqual(7)

      expect(element.position.column).toBeGreaterThanOrEqual(1)
      expect(element.position.column).toBeLessThanOrEqual(18)

      expect(element.position.row).toBeGreaterThanOrEqual(1)
      expect(element.position.row).toBeLessThanOrEqual(10)
    },
  )

  it('contains 15 lanthanides', () => {
    expect(getElementsByCategory('lanthanide')).toHaveLength(15)
  })

  it('contains 15 actinides', () => {
    expect(getElementsByCategory('actinide')).toHaveLength(15)
  })
})

describe('Element lookup', () => {
  it('finds hydrogen', () => {
    expect(getElementByAtomicNumber(1).symbol).toBe('H')
  })

  it('finds oganesson', () => {
    expect(getElementByAtomicNumber(118).symbol).toBe('Og')
  })

  it('rejects unsupported atomic numbers', () => {
    expect(() => getElementByAtomicNumber(119)).toThrow(RangeError)
  })

  it('finds an element by symbol', () => {
    expect(getElementBySymbol('Au')?.atomicNumber).toBe(79)
  })

  it('supports case-insensitive symbol lookup', () => {
    expect(getElementBySymbol('fe')?.atomicNumber).toBe(26)
  })

  it('finds an element by name', () => {
    expect(getElementByName('oxygen')?.atomicNumber).toBe(8)
  })

  it('returns undefined for an unknown element', () => {
    expect(getElementBySymbol('Xyz')).toBeUndefined()
  })

  it('searches by atomic number', () => {
    expect(searchElements('26')[0].symbol).toBe('Fe')
  })

  it('searches by partial name', () => {
    expect(searchElements('hydro')[0].symbol).toBe('H')
  })

  it('returns all elements for an empty search', () => {
    expect(searchElements('')).toHaveLength(118)
  })

  it('filters by group', () => {
    expect(getElementsByGroup(18)).toHaveLength(7)
  })

  it('filters by period', () => {
    expect(getElementsByPeriod(1)).toHaveLength(2)
  })

  it('filters by electron block', () => {
    expect(
      getElementsByBlock('s').some((element) => element.symbol === 'H'),
    ).toBe(true)
  })
})

describe('Scientific reference values', () => {
  it('stores the correct hydrogen shell population', () => {
    expect(getElementByAtomicNumber(1).electronShells).toEqual([1])
  })

  it('stores the correct sodium shell population', () => {
    expect(getElementByAtomicNumber(11).electronShells).toEqual([2, 8, 1])
  })

  it('stores the chromium configuration exception', () => {
    expect(getElementByAtomicNumber(24).electronShells).toEqual([2, 8, 13, 1])
  })

  it('stores the CIAAW carbon atomic weight', () => {
    expect(getElementByAtomicNumber(6).atomicWeight).toBe(12.011)
  })

  it('stores the revised zirconium atomic weight', () => {
    expect(getElementByAtomicNumber(40).atomicWeight).toBe(91.222)
  })

  it('does not invent an atomic weight for technetium', () => {
    expect(getElementByAtomicNumber(43).atomicWeight).toBeNull()
  })

  it('does not invent an atomic weight for oganesson', () => {
    expect(getElementByAtomicNumber(118).atomicWeight).toBeNull()
  })

  it('stores uranium with a standard atomic weight', () => {
    expect(getElementByAtomicNumber(92).atomicWeight).toBe(238.03)
  })

  it('flags predicted oganesson configuration', () => {
    expect(getElementByAtomicNumber(118).configurationStatus).toBe('predicted')
  })
})
