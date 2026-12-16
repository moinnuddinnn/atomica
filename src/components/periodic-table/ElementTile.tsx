import type { CSSProperties } from 'react'
import type { PeriodicElement } from '../../types/periodicTable'
import {
  getElementColor,
  getPropertyValue,
  type DisplayMode,
} from './displayModes'

interface ElementTileProps {
  element: PeriodicElement
  selected: boolean
  mode: DisplayMode
  onSelect: (atomicNumber: number) => void
}

export default function ElementTile({
  element,
  selected,
  mode,
  onSelect,
}: ElementTileProps) {
  const value =
    mode === 'family' ? element.atomicWeight : getPropertyValue(element, mode)

  const style = {
    gridColumn: element.position.column,
    gridRow: element.position.row + 1,
    '--element-color': getElementColor(element, mode),
  } as CSSProperties

  return (
    <button
      type="button"
      data-testid="element-tile"
      aria-label={`${element.name} (${element.symbol}), atomic number ${element.atomicNumber}`}
      aria-pressed={selected}
      title={`${element.name} · ${element.atomicNumber}`}
      className={`element-tile ${selected ? 'selected' : ''}`}
      style={style}
      onClick={() => onSelect(element.atomicNumber)}
    >
      <span className="element-number">{element.atomicNumber}</span>

      <strong className="element-symbol">{element.symbol}</strong>

      <span className="element-name">{element.name}</span>

      <span className="element-weight">
        {value === null ? '—' : Number(value.toPrecision(5))}
      </span>
    </button>
  )
}
