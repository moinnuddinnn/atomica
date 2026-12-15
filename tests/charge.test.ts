import { describe, expect, it } from 'vitest'
import { calculateCharge } from '../src/engine/atomic/charge'

describe('Atomic charge', () => {
  it('calculates a neutral atom', () => {
    expect(calculateCharge(6, 6)).toBe(0)
  })

  it('calculates a positive ion', () => {
    expect(calculateCharge(11, 10)).toBe(1)
  })

  it('calculates a negative ion', () => {
    expect(calculateCharge(17, 18)).toBe(-1)
  })

  it('rejects invalid particle counts', () => {
    expect(() => calculateCharge(-1, 2)).toThrow(RangeError)
  })
})
