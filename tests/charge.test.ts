import { describe, expect, it } from 'vitest'
import { calculateCharge } from '../src/engine/atomic/charge'

describe('Atomic charge', () => {
  describe('Neutral atoms', () => {
    it.each([
      [1, 1],
      [6, 6],
      [26, 26],
      [92, 92],
      [118, 118],
    ])('calculates charge for Z=%i', (protons, electrons) => {
      expect(calculateCharge(protons, electrons)).toBe(0)
    })
  })

  describe('Positive ions', () => {
    it.each([
      [11, 10, 1],
      [12, 10, 2],
      [13, 10, 3],
      [1, 0, 1],
    ])(
      'calculates charge for %i protons and %i electrons',
      (protons, electrons, charge) => {
        expect(calculateCharge(protons, electrons)).toBe(charge)
      },
    )
  })

  describe('Negative ions', () => {
    it.each([
      [17, 18, -1],
      [8, 10, -2],
      [16, 18, -2],
    ])(
      'calculates charge for %i protons and %i electrons',
      (protons, electrons, charge) => {
        expect(calculateCharge(protons, electrons)).toBe(charge)
      },
    )
  })

  describe('Invalid compositions', () => {
    it.each([
      [-1, 2],
      [0, 0],
      [6, -1],
      [1.5, 2],
      [6, 2.5],
      [NaN, 2],
      [Infinity, 2],
      [6, NaN],
    ])('rejects composition (%s, %s)', (protons, electrons) => {
      expect(() => calculateCharge(protons, electrons)).toThrow(
        RangeError,
      )
    })
  })
})
