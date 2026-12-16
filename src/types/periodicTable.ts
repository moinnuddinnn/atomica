import type { Element } from './atomic'

export type ElectronBlock = 's' | 'p' | 'd' | 'f'

export interface PeriodicElement extends Element {
  readonly block: ElectronBlock
  readonly fullElectronConfiguration: string | null

  readonly position: {
    readonly column: number
    readonly row: number
  }

  readonly electronegativity: number | null
  readonly firstIonizationEnergyKJMol: number | null

  readonly configurationStatus: 'predicted' | 'not-flagged'

  readonly sourceCategory: string
  readonly source: string
}
