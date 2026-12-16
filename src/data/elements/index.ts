import { ELEMENTS } from './elements'

import { assertAtomicNumber } from '../../engine/atomic/atomicNumber'

import type { ElementCategory } from '../../types/atomic'

import type { PeriodicElement, ElectronBlock } from '../../types/periodicTable'

export { ELEMENTS }

export function getElementByAtomicNumber(
  atomicNumber: number,
): PeriodicElement {
  assertAtomicNumber(atomicNumber)

  return ELEMENTS[atomicNumber - 1]
}

export function getElementBySymbol(
  symbol: string,
): PeriodicElement | undefined {
  const normalized = symbol.trim().toLowerCase()

  return ELEMENTS.find((element) => element.symbol.toLowerCase() === normalized)
}

export function getElementByName(name: string): PeriodicElement | undefined {
  const normalized = name.trim().toLowerCase()

  return ELEMENTS.find((element) => element.name.toLowerCase() === normalized)
}

export function searchElements(query: string): readonly PeriodicElement[] {
  const normalized = query.trim().toLowerCase()

  if (!normalized) {
    return ELEMENTS
  }

  return ELEMENTS.filter(
    (element) =>
      element.name.toLowerCase().includes(normalized) ||
      element.symbol.toLowerCase() === normalized ||
      String(element.atomicNumber) === normalized,
  )
}

export function getElementsByCategory(
  category: ElementCategory,
): readonly PeriodicElement[] {
  return ELEMENTS.filter((element) => element.category === category)
}

export function getElementsByPeriod(
  period: number,
): readonly PeriodicElement[] {
  return ELEMENTS.filter((element) => element.period === period)
}

export function getElementsByGroup(group: number): readonly PeriodicElement[] {
  return ELEMENTS.filter((element) => element.group === group)
}

export function getElementsByBlock(
  block: ElectronBlock,
): readonly PeriodicElement[] {
  return ELEMENTS.filter((element) => element.block === block)
}
