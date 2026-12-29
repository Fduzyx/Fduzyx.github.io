/**
 * Data transcribed from the author's ICICM 2026 presentation and accepted paper.
 * Grid: slide 5; paper Table II and Figure 2(a).
 * Windows: slide 7; paper Sections IV-B.5 / V-E and Figure 3.
 * Keep counts, per-operand capacities, and cycle windows distinct.
 */
export const gridOutcomes = [
  { bufferKiWords: 1, failures: 144, total: 153, control: false },
  { bufferKiWords: 4, failures: 117, total: 153, control: false },
  { bufferKiWords: 16, failures: 72, total: 153, control: false },
  { bufferKiWords: 512, failures: 0, total: 153, control: true },
] as const;

export const windowComparison = [
  {
    key: 'compute',
    wsCycles: 16471,
    osCycles: 20991,
    bestDataflow: 'WS',
  },
  {
    key: 'cold',
    wsCycles: 82006,
    osCycles: 56830,
    bestDataflow: 'OS',
  },
] as const;

export const windowStudy = {
  changedShapes: 13,
  totalShapes: 17,
  admittedConfigurations: 51,
  bufferKiWords: 512,
  bandwidthWordsPerCycle: 4,
  arrayRows: 8,
  arrayColumns: 8,
  layer: 'MN conv0',
  tiesRetained: true,
  units: 'cycles',
  meaning:
    'A shape is counted when its set of dataflows with the lowest cycle count differs between the two windows. Tied minima are retained.',
  source:
    'ICICM 2026 oral presentation, slide 7; paper Section V-E and Figure 3.',
} as const;
