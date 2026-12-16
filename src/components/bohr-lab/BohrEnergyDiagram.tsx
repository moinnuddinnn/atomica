import { BOHR_LEVELS, getBohrLevel } from '../../engine/atomic/bohrExperiment'

interface Props {
  atomicNumber: number
  currentN: number
  targetN: number
}

export default function BohrEnergyDiagram({
  atomicNumber,
  currentN,
  targetN,
}: Props) {
  const levels = BOHR_LEVELS.map((n) => getBohrLevel(atomicNumber, n))

  const groundEnergy = levels[0].energyEV

  function energyY(energy: number) {
    return 22 + 280 * (energy / groundEnergy)
  }

  const initialY = energyY(getBohrLevel(atomicNumber, currentN).energyEV)

  const finalY = energyY(getBohrLevel(atomicNumber, targetN).energyEV)

  const absorption = targetN > currentN

  const transitionColor = absorption ? '#fbbf24' : '#4ade80'

  return (
    <svg
      className="bohr-energy-diagram"
      viewBox="0 0 400 330"
      role="img"
      aria-label="Hydrogenic energy-level diagram"
    >
      <text x="14" y="13" fill="#94a3b8" fontSize="10">
        ENERGY / eV
      </text>

      <line
        x1="55"
        y1="22"
        x2="380"
        y2="22"
        stroke="#64748b"
        strokeDasharray="5 4"
      />

      <text x="285" y="15" fill="#94a3b8" fontSize="10">
        0 eV · Continuum
      </text>

      {levels.map((level) => {
        const n = level.principalQuantumNumber
        const y = energyY(level.energyEV)

        const active = n === currentN

        return (
          <g key={n}>
            <line
              x1="55"
              y1={y}
              x2="275"
              y2={y}
              stroke={active ? '#67e8f9' : '#475569'}
              strokeWidth={active ? 3 : 1.5}
            />

            <text x="14" y={y + 4} fill="#94a3b8" fontSize="11">
              n={n}
            </text>

            <text
              x="295"
              y={y + 4}
              fill={active ? '#67e8f9' : '#94a3b8'}
              fontSize="11"
            >
              {level.energyEV.toFixed(3)}
            </text>

            {active && <circle cx="120" cy={y} r="5" fill="#67e8f9" />}
          </g>
        )
      })}

      {currentN !== targetN && (
        <g>
          <line
            x1="210"
            y1={initialY}
            x2="210"
            y2={finalY}
            stroke={transitionColor}
            strokeWidth="2"
            strokeDasharray="4 3"
          />

          <polygon
            points={[
              `210,${finalY}`,
              `205,${finalY + (absorption ? 7 : -7)}`,
              `215,${finalY + (absorption ? 7 : -7)}`,
            ].join(' ')}
            fill={transitionColor}
          />
        </g>
      )}
    </svg>
  )
}
