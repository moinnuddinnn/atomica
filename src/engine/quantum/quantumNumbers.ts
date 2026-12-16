import type { QuantumNumbers } from '../../types/atomic'

export function assertPrincipalQuantumNumber(n: number): void {
  if (!Number.isSafeInteger(n) || n < 1) {
    throw new RangeError('Invalid principal quantum number')
  }
}

export function assertQuantumNumbers(numbers: QuantumNumbers): void {
  const { n, l, m } = numbers

  assertPrincipalQuantumNumber(n)

  if (!Number.isInteger(l) || l < 0 || l >= n) {
    throw new RangeError('Invalid angular momentum quantum number')
  }

  if (!Number.isInteger(m) || Math.abs(m) > l) {
    throw new RangeError('Invalid magnetic quantum number')
  }
}
