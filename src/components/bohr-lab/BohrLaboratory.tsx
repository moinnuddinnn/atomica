import { useState } from 'react'

import type { PeriodicElement } from '../../types/periodicTable'

import {
  BOHR_LEVELS,
  getBohrLevel,
  getBohrTransition,
  supportsBohrExperiment,
} from '../../engine/atomic/bohrExperiment'

import { useSimulationStore } from '../../store/simulationStore'

import AtomViewport from '../atom-viewer/AtomViewport'
import BohrEnergyDiagram from './BohrEnergyDiagram'

interface Props {
  element: PeriodicElement
}

type Transition = ReturnType<typeof getBohrTransition>

export default function BohrLaboratory({ element }: Props) {
  const z = element.atomicNumber

  const [enabled, setEnabled] = useState(false)
  const [currentN, setCurrentN] = useState(1)
  const [targetN, setTargetN] = useState(2)

  const [lastTransition, setLastTransition] = useState<Transition | null>(null)

  const setPlaying = useSimulationStore((state) => state.setPlaying)

  const supported = supportsBohrExperiment(z)
  const active = enabled && supported

  const level = active ? getBohrLevel(z, currentN) : null

  const planned =
    active && currentN !== targetN
      ? getBohrTransition(z, currentN, targetN)
      : null

  const previous =
    lastTransition?.initial.atomicNumber === z ? lastTransition : null

  const transition = planned ?? previous

  const ionLabel =
    z === 1 ? element.symbol : `${element.symbol}${z === 2 ? '' : z - 1}+`

  function applyTransition() {
    if (!planned) return

    setLastTransition(planned)
    setCurrentN(targetN)
  }

  function resetLevels() {
    setCurrentN(1)
    setTargetN(2)
    setLastTransition(null)
    setPlaying(false)
  }

  return (
    <div className="bohr-laboratory">
      <div className="bohr-model-selector">
        <button
          className="mode-button"
          aria-pressed={!active}
          onClick={() => {
            setEnabled(false)
            setPlaying(false)
          }}
        >
          Neutral atom
        </button>

        <button
          className="mode-button"
          aria-pressed={active}
          disabled={!supported}
          onClick={() => {
            setEnabled(true)
            setPlaying(false)
          }}
        >
          Hydrogenic model
        </button>
      </div>

      {!supported && (
        <p className="scientific-disclaimer">
          The mathematical Bohr laboratory currently supports elements H through
          Ne. The neutral atom preview remains available.
        </p>
      )}

      <AtomViewport
        element={element}
        mode="bohr"
        hydrogenicLevel={active ? currentN : undefined}
      />

      {active && level && (
        <section
          className="bohr-experiment"
          aria-label="Mathematical Bohr laboratory"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">SINGLE-ELECTRON SYSTEM</span>

              <h2>{ionLabel} · Bohr Laboratory</h2>
            </div>

            <span className="viewport-badge">ANALYTICAL MODEL</span>
          </div>

          <div className="bohr-statistics">
            <div>
              <small>Nuclear charge</small>
              <strong>+{z}e</strong>
            </div>

            <div>
              <small>Electrons</small>
              <strong>1</strong>
            </div>

            <div>
              <small>Net charge</small>
              <strong>{level.charge}e</strong>
            </div>

            <div>
              <small>Orbital radius</small>

              <strong data-testid="bohr-radius">
                {level.radiusNm.toFixed(5)} nm
              </strong>
            </div>

            <div>
              <small>Electron energy</small>

              <strong data-testid="bohr-energy">
                {level.energyEV.toFixed(4)} eV
              </strong>
            </div>
          </div>

          <div className="bohr-level-controls">
            <label>
              Current energy level
              <select
                aria-label="Current energy level"
                value={currentN}
                onChange={(event) => {
                  setCurrentN(Number(event.target.value))
                  setLastTransition(null)
                }}
              >
                {BOHR_LEVELS.map((n) => (
                  <option key={n} value={n}>
                    n = {n}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Target energy level
              <select
                aria-label="Target energy level"
                value={targetN}
                onChange={(event) => {
                  setTargetN(Number(event.target.value))
                  setLastTransition(null)
                }}
              >
                {BOHR_LEVELS.map((n) => (
                  <option key={n} value={n}>
                    n = {n}
                  </option>
                ))}
              </select>
            </label>

            <button className="playback-button" onClick={resetLevels}>
              Reset energy levels
            </button>
          </div>

          <BohrEnergyDiagram
            atomicNumber={z}
            currentN={currentN}
            targetN={targetN}
          />

          {transition && (
            <div className={`photon-result ${transition.kind}`}>
              <span className="eyebrow">
                {planned ? 'PLANNED TRANSITION' : 'LAST APPLIED TRANSITION'}
              </span>

              <h3 data-testid="photon-kind">
                {transition.kind === 'absorption'
                  ? 'Photon absorption'
                  : 'Photon emission'}
              </h3>

              <p>
                n = {transition.initial.principalQuantumNumber}
                {' → '}n = {transition.final.principalQuantumNumber}
              </p>

              <dl className="property-list">
                <div>
                  <dt>Photon energy</dt>

                  <dd>{transition.energyEV.toFixed(5)} eV</dd>
                </div>

                <div>
                  <dt>Photon frequency</dt>

                  <dd>{transition.frequencyHz.toExponential(4)} Hz</dd>
                </div>

                <div>
                  <dt>Photon wavelength</dt>

                  <dd data-testid="photon-wavelength">
                    {transition.wavelengthNm.toFixed(2)} nm
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <button
            className="playback-button transition-button"
            disabled={!planned}
            onClick={applyTransition}
          >
            Apply photon transition
          </button>

          <p className="scientific-disclaimer">
            Nonrelativistic single-electron model with infinite nuclear mass.
            Changing the current level directly prepares a state. Applying a
            photon transition changes the state according to the calculated
            energy difference. Electron trajectories remain illustrative.
          </p>
        </section>
      )}
    </div>
  )
}
