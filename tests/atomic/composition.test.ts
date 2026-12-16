import { describe, expect, it } from 'vitest'
import { calculateAtomicProperties } from '../../src/engine/atomic/composition'
import { assertAtomicNumber } from '../../src/engine/atomic/atomicNumber'

describe('Atomic number validation', () => {
  it.each([1, 6, 118])('accepts Z=%i', (z) => {
    expect(() => assertAtomicNumber(z)).not.toThrow()
  })

  it.each([0, -1, 119, 1.5, NaN, Infinity])('rejects Z=%s', (z) => {
    expect(() => assertAtomicNumber(z)).toThrow(RangeError)
  })
})

describe('Atomic composition', () => {
  it('calculates carbon-12', () => {
    expect(
      calculateAtomicProperties({
        protons: 6,
        neutrons: 6,
        electrons: 6,
      }),
    ).toEqual({
      protons: 6,
      neutrons: 6,
      electrons: 6,
      atomicNumber: 6,
      massNumber: 12,
      charge: 0,
    })
  })

  it('calculates a sodium cation', () => {
    const atom = calculateAtomicProperties({
      protons: 11,
      neutrons: 12,
      electrons: 10,
    })

    expect(atom.massNumber).toBe(23)
    expect(atom.charge).toBe(1)
  })

  it('calculates a chloride anion', () => {
    const atom = calculateAtomicProperties({
      protons: 17,
      neutrons: 18,
      electrons: 18,
    })

    expect(atom.charge).toBe(-1)
  })

  it('supports hydrogen without neutrons', () => {
    const atom = calculateAtomicProperties({
      protons: 1,
      neutrons: 0,
      electrons: 1,
    })

    expect(atom.massNumber).toBe(1)
  })

  it.each([-1, 0.5, Infinity, NaN])(
    'rejects invalid neutron count %s',
    (neutrons) => {
      expect(() =>
        calculateAtomicProperties({
          protons: 6,
          neutrons,
          electrons: 6,
        }),
      ).toThrow(RangeError)
    },
  )

  it('rejects negative electron counts', () => {
    expect(() =>
      calculateAtomicProperties({
        protons: 1,
        neutrons: 0,
        electrons: -1,
      }),
    ).toThrow(RangeError)
  })

  it('rejects mass numbers exceeding numerical limits', () => {
    expect(() =>
      calculateAtomicProperties({
        protons: 1,
        neutrons: Number.MAX_SAFE_INTEGER,
        electrons: 1,
      }),
    ).toThrow(RangeError)
  })
})
