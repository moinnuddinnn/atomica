export type SimulationMode = 'bohr' | 'electron-cloud' | 'orbital' | 'nucleus'

export type ScientificModel =
  | 'classical-approximation'
  | 'quantum-mechanical'
  | 'numerical-approximation'
  | 'illustrative'

export interface SimulationMetadata {
  readonly id: SimulationMode
  readonly name: string
  readonly description: string
  readonly scientificModel: ScientificModel
  readonly assumptions: readonly string[]
}

export interface SimulationEngine<TInput, TResult> {
  readonly metadata: SimulationMetadata

  calculate(input: TInput): TResult
}
