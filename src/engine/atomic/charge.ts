/**
 * Returns the net atomic charge in elementary charge units.
 */
export function calculateCharge(
  protons: number,
  electrons: number,
): number {
  if (
    !Number.isInteger(protons) ||
    !Number.isInteger(electrons) ||
    protons < 1 ||
    electrons < 0
  ) {
    throw new RangeError('Invalid atomic composition')
  }

  return protons - electrons
}
