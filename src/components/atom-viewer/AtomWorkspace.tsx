import { getElementByAtomicNumber } from '../../data/elements'
import { useSimulationStore } from '../../store/simulationStore'

import type { SimulationMode } from '../../types/simulation'

import AtomViewport from './AtomViewport'
import BohrLaboratory from '../bohr-lab/BohrLaboratory'

const modes: Record<SimulationMode, string> = {
  bohr: 'Bohr model',
  'electron-cloud': 'Electron cloud',
  orbital: 'Orbitals',
  nucleus: 'Nucleus',
}

export default function AtomWorkspace() {
  const atomicNumber = useSimulationStore((state) => state.selectedAtomicNumber)

  const mode = useSimulationStore((state) => state.mode)

  const setMode = useSimulationStore((state) => state.setMode)

  const element = getElementByAtomicNumber(atomicNumber)

  return (
    <section
      className="panel simulation-panel"
      aria-label="Atomic simulation workspace"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">03 / ATOMIC LABORATORY</span>

          <h2>{element.name} Simulator</h2>
        </div>

        <span className="workspace-status">RENDERING MODULE</span>
      </div>

      <div className="simulation-modes">
        {Object.entries(modes).map(([key, label]) => (
          <button
            key={key}
            aria-pressed={mode === key}
            className={`mode-button ${mode === key ? 'active' : ''}`}
            onClick={() => setMode(key as SimulationMode)}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'bohr' ? (
        <BohrLaboratory element={element} />
      ) : mode === 'nucleus' ? (
        <AtomViewport element={element} mode={mode} />
      ) : (
        <div className="simulation-viewport">
          <div className="viewport-crosshair" />

          <div className="viewport-symbol">{element.symbol}</div>

          <span className="eyebrow">{modes[mode]}</span>

          <p>Quantum visualization under development</p>

          <small>Scientific data loaded successfully</small>
        </div>
      )}

      <div className="shell-section">
        <span className="eyebrow">NEUTRAL ATOM SHELL POPULATIONS</span>

        <div className="shell-populations">
          {element.electronShells?.map((count, index) => (
            <div className="shell-counter" key={index}>
              <small>n = {index + 1}</small>

              <strong>{count}</strong>

              <span>electrons</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
