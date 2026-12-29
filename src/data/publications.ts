/** Preserve the CV author order and distinguish acceptance from publication. */
export const publications = [
  {
    id: 'icicm-2026',
    year: 2026,
    title: 'Beyond Capacity Checks: Read-Trace Consistency in Systolic-Array Simulator Evaluation',
    authors: ['Yixuan Zhuang', 'Shiting Wang', 'Ruiyao Qin', 'Keren Zhu'],
    conference: '11th International Conference on Integrated Circuits and Microsystems',
    acronym: 'ICICM 2026',
    presentationDate: '2026-10-17',
    // Status, award and link labels are in `publication` in src/i18n/, in the same order.
    links: ['https://krz.engineer/news/#icicm-best-presentation-2026', 'https://krz.engineer/publications/#paper-C68'],
    // No verified proceedings URL, paper PDF, or DOI has been supplied.
  },
] as const;
