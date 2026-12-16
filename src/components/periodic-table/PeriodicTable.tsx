import { useState } from 'react'
import { searchElements } from '../../data/elements'
import { useSimulationStore } from '../../store/simulationStore'
import type { ElementCategory } from '../../types/atomic'

import ElementTile from './ElementTile'
import { FAMILY_PALETTE } from './palette'
import { DISPLAY_MODES, type DisplayMode } from './displayModes'

export default function PeriodicTable() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ElementCategory | 'all'>('all')

  const [mode, setMode] = useState<DisplayMode>('family')

  const selected = useSimulationStore((state) => state.selectedAtomicNumber)

  const selectElement = useSimulationStore((state) => state.selectElement)

  const elements = searchElements(query).filter(
    (element) => category === 'all' || element.category === category,
  )

  return (
    <section className="panel periodic-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">01 / ELEMENT EXPLORER</span>
          <h2>Periodic Table</h2>
        </div>

        <span className="element-count" aria-live="polite">
          {elements.length} / 118 elements
        </span>
      </div>

      <div className="table-controls">
        <input
          type="search"
          aria-label="Search elements"
          placeholder="Search name, symbol or atomic number..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <select
          aria-label="Chemical family"
          value={category}
          onChange={(event) =>
            setCategory(event.target.value as ElementCategory | 'all')
          }
        >
          <option value="all">All chemical families</option>

          {Object.entries(FAMILY_PALETTE).map(([key, family]) => (
            <option key={key} value={key}>
              {family.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Display mode"
          value={mode}
          onChange={(event) => setMode(event.target.value as DisplayMode)}
        >
          {Object.entries(DISPLAY_MODES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <button
          className="secondary-button"
          onClick={() => {
            setQuery('')
            setCategory('all')
            setMode('family')
          }}
        >
          Reset
        </button>
      </div>

      {elements.length === 0 ? (
        <p role="status" className="empty-state">
          No matching elements found.
        </p>
      ) : (
        <div className="table-scroll">
          <div className="periodic-grid">
            {Array.from({ length: 18 }, (_, index) => (
              <span
                className="group-label"
                key={index}
                style={{
                  gridColumn: index + 1,
                  gridRow: 1,
                }}
              >
                {index + 1}
              </span>
            ))}

            {elements.map((element) => (
              <ElementTile
                key={element.atomicNumber}
                element={element}
                selected={selected === element.atomicNumber}
                mode={mode}
                onSelect={selectElement}
              />
            ))}
          </div>
        </div>
      )}

      {mode === 'family' ? (
        <div className="family-legend">
          {Object.entries(FAMILY_PALETTE).map(([key, family]) => (
            <button
              key={key}
              className="legend-item"
              aria-pressed={category === key}
              onClick={() =>
                setCategory(category === key ? 'all' : (key as ElementCategory))
              }
            >
              <span
                className="legend-dot"
                style={{ background: family.color }}
              />

              {family.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="gradient-legend">
          <span>Low</span>
          <div className="gradient-bar" />
          <span>High</span>
          <span>Grey = unavailable</span>
        </div>
      )}
    </section>
  )
}
