export function assertAtomicNumber(value: number): void {
  if (!Number.isInteger(value) || value < 1 || value > 118) {
    throw new RangeError('Atomic number must be an integer between 1 and 118')
  }
}
