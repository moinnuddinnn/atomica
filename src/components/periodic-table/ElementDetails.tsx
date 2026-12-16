import { getElementByAtomicNumber } from '../../data/elements'
import { useSimulationStore } from '../../store/simulationStore'
import { useSelectionAnimation } from '../../animation/transitions/useSelectionAnimation'
import { FAMILY_PALETTE } from './palette'

export default function ElementDetails() {
  const atomicNumber = useSimulationStore((state) => state.selectedAtomicNumber)

  const element = getElementByAtomicNumber(atomicNumber)
  const family = FAMILY_PALETTE[element.category]
  const animationRef = useSelectionAnimation(atomicNumber)

  const properties = [
    ['Atomic number', element.atomicNumber],
    ['Atomic weight', element.atomicWeight ?? 'Unavailable'],
    ['Period', element.period],
    ['Group', element.group ?? 'Detached series'],
    ['Electron block', element.block],
    ['Electronegativity', element.electronegativity ?? 'Unavailable'],
    [
      'First ionization energy',
      element.firstIonizationEnergyKJMol === null
        ? 'Unavailable'
        : `${element.firstIonizationEnergyKJMol} kJ/mol`,
    ],
    ['Protons', element.atomicNumber],
    ['Electrons (neutral atom)', element.atomicNumber],
  ]

  return (
    <section className="panel details-panel" aria-label="Element information">
      <span className="eyebrow">02 / ELEMENT INFORMATION</span>

      <div ref={animationRef}>
        <div className="element-identity">
          <div className="large-element-symbol" style={{ color: family.color }}>
            {element.symbol}
          </div>

          <div>
            <span className="muted">ELEMENT {element.atomicNumber}</span>

            <h2>{element.name}</h2>

            <span style={{ color: family.color }}>{family.label}</span>
          </div>
        </div>

        <dl className="property-list">
          {properties.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="configuration">
          <span className="eyebrow">ELECTRON CONFIGURATION</span>

          <p>{element.electronConfiguration ?? 'Unavailable'}</p>

          {element.configurationStatus === 'predicted' && (
            <small className="warning">
              Theoretically predicted configuration
            </small>
          )}
        </div>
      </div>
    </section>
  )
}
