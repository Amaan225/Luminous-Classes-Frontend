// Cut-off pages. Only figures the exam body itself publishes, each tied to the document it came from
// and the cycle it belongs to. A cut-off without a year and a document date is meaningless, so both are
// part of every table here. Nothing on these pages is a prediction.
export const CUTOFF_PAGES = [
  {
    slug: 'ctet-cutoff',
    exam: 'CTET',
    h1: 'CTET qualifying marks and cut-off',
    title: 'CTET Qualifying Marks 2026: 60 Per Cent, 90 of 150 | Tutor49',
    description: 'CTET qualifying marks: 60 per cent, which is 90 out of 150, quoted from the CTET September 2026 Information Bulletin. The bulletin publishes no separate reduced pass mark.',
    intro: 'CTET is a qualifying test, not a ranking one: there is no cut-off list and no merit order. What matters is the pass mark the exam body sets, and the CTET September 2026 Information Bulletin states it plainly in section 9, quoting NCTE Notification No.76-4/2010/NCTE/Acad dated 11.02.2011: a person who scores 60 per cent or more in the TET exam will be considered as TET pass.',
    note: 'The same section says school managements may give concessions to SC, ST, OBC and differently abled candidates in line with their own reservation policy. The bulletin does not publish a separate reduced pass mark for CTET, so this page does not print one. Any 82.5 figure you see elsewhere is not from the bulletin.',
    tables: [
      { name: 'Pass mark, both papers', head: ['Paper', 'Total marks', 'Pass mark, 60 per cent'], rows: [['Paper 1, classes 1 to 5', '150', '90'], ['Paper 2, classes 6 to 8', '150', '90']] },
    ],
    source: ['https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf', 'CTET September 2026 Information Bulletin, section 9'],
    checked: 'Checked on 20 December 2026 against the bulletin linked from ctet.nic.in.',
    practice: [['/learn/ctet', 'Free CTET practice sets'], ['/ctet-exam-pattern', 'CTET exam pattern']],
  },
  {
    slug: 'ssc-cgl-cutoff',
    exam: 'SSC CGL',
    h1: 'SSC CGL cut-off marks',
    title: 'SSC CGL Cut Off Marks, 2025 and 2024 Cycles | Tutor49',
    description: 'SSC CGL cut-off marks taken from the Commission result write-ups: the 2025 final write-up dated 14 May 2026 and the 2024 final write-up, each labelled with its cycle.',
    intro: 'SSC CGL cut-offs are published by the Staff Selection Commission in its result write-ups, separately for each cycle and each post. Two cycles are listed here, each with the document it came from. Marks are out of the paper total for that stage, and the last selected candidate figure is the mark of the candidate who took the final seat in that category, not a target to aim at.',
    note: 'The 2025 write-up lists the last selected marks for every post code. Two of those posts are shown here; the rest are in the write-up itself, linked below. Treat any figure on a coaching site that is not traceable to a Commission write-up as unverified.',
    tables: [
      { name: 'SSC CGL 2025, final result write-up dated 14 May 2026: last selected candidate, total marks', head: ['Post', 'Category', 'Total marks of last selected'], rows: [['Junior Statistical Officer, C37', 'UR', '394.50'], ['Junior Statistical Officer, C37', 'EWS', '391.50'], ['Junior Statistical Officer, C37', 'OBC', '388.50'], ['Junior Statistical Officer, C37', 'SC', '373.50'], ['Junior Statistical Officer, C37', 'ST', '356.50'], ['Junior Statistical Officer, C37', 'OH', '352.00'], ['Junior Statistical Officer, C37', 'VH', '268.50'], ['Junior Statistical Officer, C37', 'HH', '243.50'], ['Junior Statistical Officer, C37', 'PwD Others', '215.50'], ['Statistical Investigator Gr. II, C36', 'UR', '384.00'], ['Statistical Investigator Gr. II, C36', 'OBC', '372.50'], ['Statistical Investigator Gr. II, C36', 'EWS', '368.50'], ['Statistical Investigator Gr. II, C36', 'SC', '366.00'], ['Statistical Investigator Gr. II, C36', 'OH', '341.00'], ['Statistical Investigator Gr. II, C36', 'HH', 'No candidate selected in this category']] },
      { name: 'SSC CGL 2024, final result write-up: cut-off marks, all posts except SI Gr. II', head: ['Category', 'Cut-off marks', 'Candidates available'], rows: [['UR', '322.77352', '11631'], ['OBC', '306.27841', '28628'], ['EWS', '300.03797', '14575'], ['SC', '285.45888', '15875'], ['ST', '266.49513', '8295'], ['OH', '258.66022', '1043'], ['VH', '219.45053', '810'], ['ESM', '202.28472', '5497'], ['HH', '181.89266', '1011'], ['PwD Others', '136.73346', '686']] },
    ],
    source: ['https://ssc.gov.in/api/attachment/uploads/masterData/Results/writeup_14052026.pdf', 'SSC CGL 2025 final result write-up, 14 May 2026'],
    source2: ['https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/CGLE%20-24%20Final%20Result%20Writeup_12325.pdf', 'SSC CGL 2024 final result write-up'],
    checked: 'Checked on 20 December 2026 against both write-ups on ssc.gov.in.',
    practice: [['/learn/ssc-cgl', 'Free SSC CGL practice sets'], ['/ssc-cgl-exam-pattern', 'SSC CGL exam pattern']],
  },
  {
    slug: 'ugc-net-cutoff',
    exam: 'UGC NET',
    h1: 'UGC NET cut-off marks',
    title: 'UGC NET Cut Off Marks, June 2026 Cycle | Tutor49',
    description: 'UGC NET June 2026 cut-off marks for Sociology, Commerce and English, category wise, taken from the NTA notice dated 17 September 2026.',
    intro: 'NTA publishes UGC NET cut-offs subject by subject and category by category after each cycle, and it publishes three separate lists: Junior Research Fellowship, Assistant Professor, and admission to PhD only. The cut-off for one list is not the cut-off for another, so a single figure for a subject is meaningless without saying which list it belongs to.',
    note: 'The notice this page draws from covers Sociology, Commerce and English. NTA publishes the remaining subjects in the full document linked below; those are not reproduced here because they were not in the notice we could read.',
    tables: [
      { name: 'UGC NET June 2026, examination held 9 and 10 September 2026: cut-off marks', head: ['Subject', 'Category', 'JRF cut-off', 'Assistant Professor cut-off', 'PhD only cut-off'], rows: [["Sociology", "UR", "232", "206", "174"], ["Sociology", "OBC (NCL)", "222", "184", "154"], ["Sociology", "EWS", "224", "184", "146"], ["Sociology", "SC", "210", "168", "140"], ["Sociology", "ST", "200", "164", "142"], ["Commerce", "UR", "210", "182", "160"], ["Commerce", "OBC (NCL)", "198", "166", "146"], ["Commerce", "EWS", "200", "166", "142"], ["Commerce", "SC", "186", "156", "138"], ["Commerce", "ST", "182", "152", "136"], ["English", "UR", "226", "198", "172"], ["English", "OBC (NCL)", "214", "180", "156"], ["English", "EWS", "216", "176", "150"], ["English", "SC", "202", "166", "146"], ["English", "ST", "198", "164", "144"]] },
    ],
    source: ['https://nta.gov.in/cms/uploads/Notice_20260917235839_27f7784ab4.pdf', 'NTA notice, subject and category wise cut-off marks, 17 September 2026'],
    source2: ['https://ugcnet.nta.nic.in/document/ugc-net-exam-june-2026-84-subjects-category-wise-cut-off-marks/', 'UGC NET June 2026, all 84 subjects, on ugcnet.nta.nic.in'],
    checked: 'Checked on 20 December 2026 against the NTA notice on nta.gov.in.',
    practice: [['/learn/ugc-net', 'Free UGC NET practice sets'], ['/ugc-net-exam-pattern', 'UGC NET exam pattern']],
  },
];
export const cutoffBySlug = (slug) => CUTOFF_PAGES.find((p) => p.slug === slug);
