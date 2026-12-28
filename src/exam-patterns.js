import { EXAM_GUIDES } from './exam-guides.js';
// Exam pattern data, kept in plain JS so the prerender script can import it without a JSX loader.
export const EXAM_PATTERNS = [
  {
    slug: 'ctet-exam-pattern',
    exam: 'CTET',
    h1: 'CTET exam pattern and free practice sets',
    title: 'CTET Exam Pattern: 150 Questions in 150 Minutes | Tutor49',
    description: 'CTET Paper 1 and Paper 2: 150 questions, 150 marks, 150 minutes, no negative marking, 90 marks (60 per cent) to qualify. Section-wise counts and free practice sets.',
    intro: 'The Central Teacher Eligibility Test is conducted by CBSE. Paper 1 is for teaching classes 1 to 5 and Paper 2 for classes 6 to 8. Both papers carry 150 questions and 150 marks in 150 minutes, with 1 mark per question and no negative marking. A candidate needs 60 per cent, which is 90 marks, to pass. The CTET bulletin leaves any concession for SC, ST, OBC and differently abled candidates to the reservation policy of the school management, and it publishes no lower pass mark.',
    note: 'CBSE announces each CTET cycle separately. This page describes the pattern, not a date for the next cycle; check ctet.nic.in for that.',
    papers: [
      { name: 'Paper 1, classes 1 to 5', rows: [['Child Development and Pedagogy', 30], ['Language I', 30], ['Language II', 30], ['Mathematics', 30], ['Environmental Studies', 30]] },
      { name: 'Paper 2, classes 6 to 8', rows: [['Child Development and Pedagogy', 30], ['Language I', 30], ['Language II', 30], ['Mathematics and Science, or Social Studies and Social Science', 60]] },
    ],
    practice: [['/learn/ctet', 'All CTET practice sets, including a 150-question full paper'], ['/learn/ctet/mathematics', 'CTET Paper 1 Mathematics'], ['/learn/ctet/child-development-and-pedagogy', 'CTET Child Development and Pedagogy']],
    source: ['https://ctet.nic.in/', 'Official CTET site (CBSE)'],
    faqs: [
      ['Is there negative marking in CTET?', 'No. Each correct answer carries 1 mark and a wrong answer costs nothing, so attempt every question you can reason through.'],
      ['How many questions are in CTET Paper 2?', '150 questions in 150 minutes: 30 each for Child Development and Pedagogy, Language I and Language II, and 60 for either Mathematics and Science or Social Studies and Social Science.'],
      ['What is the CTET qualifying mark?', '90 out of 150, which is 60 per cent. The CTET September 2026 Information Bulletin quotes NCTE Notification No.76-4/2010/NCTE/Acad dated 11.02.2011: a person who scores 60 per cent or more is TET pass. It says school managements may give concessions to SC, ST, OBC and differently abled candidates under their own reservation policy, and it publishes no separate lower mark, so this page does not print one.'],
    ],
  },
  {
    slug: 'ssc-chsl-exam-pattern',
    exam: 'SSC CHSL',
    h1: 'SSC CHSL Tier 1 exam pattern and free practice sets',
    title: 'SSC CHSL Tier 1 Exam Pattern and Free Practice Sets | Tutor49',
    description: 'SSC CHSL Tier 1 pattern: 100 questions, 200 marks, 60 minutes, four sections of 25, plus 0.50 negative marking. Free sectional and full practice sets with answers explained.',
    intro: 'SSC CHSL Tier 1 is a computer-based test of 100 questions carrying 200 marks in 60 minutes. Each section has 25 questions worth 2 marks each, and 0.50 is deducted for a wrong answer. The four sections are General Intelligence, General Awareness, Quantitative Aptitude and English Language. Candidates who clear Tier 1 go on to Tier 2.',
    note: 'SSC publishes the scheme in each year\'s notice. Check ssc.gov.in for the current cycle and its dates.',
    papers: [
      { name: 'Tier 1, computer-based test', rows: [['General Intelligence and Reasoning', 25], ['General Awareness', 25], ['Quantitative Aptitude', 25], ['English Language', 25]] },
    ],
    practice: [['/learn/ssc-chsl', 'All SSC CHSL practice sets, including four full-length mocks'], ['/learn/ssc-chsl/quantitative-aptitude', 'SSC CHSL Quantitative Aptitude'], ['/learn/ssc-chsl/reasoning', 'SSC CHSL Reasoning'], ['/learn/ssc-chsl/english', 'SSC CHSL English Language']],
    source: ['https://ssc.gov.in/', 'Official SSC site'],
    faqs: [
      ['How long is SSC CHSL Tier 1?', '60 minutes for 100 questions. The four sections carry equal weight, so the paper rewards finishing the easy sections quickly and leaving time for the harder ones.'],
      ['Is there negative marking in SSC CHSL Tier 1?', 'Yes. A correct answer is worth 2 marks and a wrong answer costs 0.50, so a blind guess on four options is close to break-even and a reasoned guess is worth taking.'],
      ['How many marks is SSC CHSL Tier 1?', '200 marks: four sections of 25 questions at 2 marks each.'],
    ],
  },
];

// ---------------------------------------------------------------------------
// The other six exams. Their pattern facts live once, in EXAM_GUIDES, with the official document each
// fact came from and the date it was checked. These pages are assembled from that same data, so a number
// can never drift between the practice page and the pattern page.
// ---------------------------------------------------------------------------
const guide = (exam) => EXAM_GUIDES[exam];
const qIndex = (exam) => guide(exam).pattern.head.indexOf('Questions');
const paper = (exam, name, label) => ({
  name,
  rows: guide(exam).pattern.rows.map((r) => [label ? label(r) : r[0], Number(r[qIndex(exam)])]),
});
const faqsOf = (exam) => guide(exam).faqs;

const SIX = {
  'SSC CGL': {
    slug: 'ssc-cgl-exam-pattern',
    h1: 'SSC CGL Tier 1 exam pattern and free practice sets',
    title: 'SSC CGL Tier 1 Exam Pattern and Free Practice | Tutor49',
    description: 'SSC CGL Tier 1 pattern: 100 questions, 200 marks, 60 minutes, four sections of 25 at 2 marks each, 0.50 negative marking. Free practice sets with answers.',
    intro: 'SSC CGL Tier 1 is a computer-based test of 100 questions carrying 200 marks in 60 minutes. Four sections of 25 questions carry 50 marks each, and a wrong answer costs 0.50. Candidates who clear Tier 1 sit Tier 2. Every number on this page comes from the SSC scheme of examination, checked on 19 December 2026.',
    note: 'SSC sets the scheme in each year\'s notice and publishes dates separately. Check ssc.gov.in for the current cycle; this page describes the pattern, not a date.',
    papers: [paper('SSC CGL', 'Tier 1, computer-based test')],
    practice: [['/learn/ssc-cgl', 'All SSC CGL practice sets, including full-length mocks'], ['/learn/ssc-cgl/general-awareness', 'SSC CGL General Awareness'], ['/learn/ssc-cgl/quantitative-aptitude', 'SSC CGL Quantitative Aptitude'], ['/learn/ssc-cgl/reasoning', 'SSC CGL Reasoning'], ['/learn/ssc-cgl/english', 'SSC CGL English Comprehension']],
  },
  'SSC MTS': {
    slug: 'ssc-mts-exam-pattern',
    h1: 'SSC MTS exam pattern and free practice sets',
    title: 'SSC MTS Exam Pattern, Two Sessions and Practice | Tutor49',
    description: 'SSC MTS pattern: 90 questions, 270 marks in two sessions of 45 minutes, 3 marks per question, no negative marking in Session 1. Free SSC MTS practice sets.',
    intro: 'The SSC MTS (Non-Technical) paper is sat in two sessions on the same day. Session 1 is numerical and mathematical ability plus reasoning, 40 questions at 3 marks each. Session 2 is general awareness plus English language and comprehension, 50 questions at 3 marks each. Each session runs 45 minutes and there is no negative marking in Session 1. Every number here comes from the SSC scheme of examination, checked on 19 December 2026.',
    note: 'Session 2 carries a penalty for wrong answers, and its exact rule is set in the current notice on ssc.gov.in. SSC publishes examination dates separately from the scheme.',
    papers: [paper('SSC MTS', 'Session 1 and Session 2, computer-based', (r) => r[0] + ': ' + r[1])],
    practice: [['/learn/ssc-mts', 'All SSC MTS practice sets'], ['/learn/ssc-mts/quantitative-aptitude', 'SSC MTS Quantitative Aptitude'], ['/learn/ssc-mts/reasoning', 'SSC MTS Reasoning'], ['/learn/ssc-mts/english', 'SSC MTS English Language and Comprehension'], ['/learn/ssc-mts/general-awareness', 'SSC MTS General Awareness']],
  },
  'SSC GD': {
    slug: 'ssc-gd-exam-pattern',
    h1: 'SSC GD Constable exam pattern and free practice sets',
    title: 'SSC GD Constable Exam Pattern and Free Practice | Tutor49',
    description: 'SSC GD pattern: 80 questions, 160 marks, 60 minutes, four parts of 20 at 2 marks each, with 0.25 negative marking. Free SSC GD practice sets with answers.',
    intro: 'The SSC GD Constable computer-based examination is one paper of 80 questions carrying 160 marks in 60 minutes. Four parts of 20 questions carry 40 marks each: general intelligence and reasoning, general knowledge and general awareness, elementary mathematics, and English or Hindi. A wrong answer costs 0.25. Every number here comes from the SSC notice for Constable (GD) 2026, checked on 19 December 2026.',
    note: 'Clearing the paper is one stage. The physical standard test, physical efficiency test, medical examination and document verification follow, and the physical tests are run by the CAPFs.',
    papers: [paper('SSC GD', 'Computer-based examination')],
    practice: [['/learn/ssc-gd', 'All SSC GD practice sets'], ['/learn/ssc-gd/quantitative-aptitude', 'SSC GD Elementary Mathematics'], ['/learn/ssc-gd/reasoning', 'SSC GD General Intelligence and Reasoning'], ['/learn/ssc-gd/english', 'SSC GD English'], ['/learn/ssc-gd/general-awareness', 'SSC GD General Knowledge and General Awareness']],
  },
  'RRB NTPC': {
    slug: 'rrb-ntpc-exam-pattern',
    h1: 'RRB NTPC CBT 1 exam pattern and free practice sets',
    title: 'RRB NTPC CBT 1 Exam Pattern and Free Practice | Tutor49',
    description: 'RRB NTPC CBT 1 pattern: 100 questions, 100 marks, 90 minutes, three sections, with one third of a mark deducted for a wrong answer. Free practice sets.',
    intro: 'The first stage CBT of RRB NTPC is one 90-minute paper of 100 questions worth 1 mark each: 40 general awareness, 30 mathematics, and 30 general intelligence and reasoning. One third of a mark is deducted for a wrong answer, and marks are normalised across shifts. Every number here comes from RRB CEN No. 06/2026, checked on 19 December 2026.',
    note: 'The CEN does not fix CBT dates; RRBs publish the schedule and city details later on the official RRB sites. The second stage CBT, document verification and medical follow the first stage.',
    papers: [paper('RRB NTPC', 'First stage CBT')],
    practice: [['/learn/rrb-ntpc', 'All RRB NTPC practice sets'], ['/learn/rrb-ntpc/general-awareness', 'RRB NTPC General Awareness'], ['/learn/rrb-ntpc/quantitative-aptitude', 'RRB NTPC Mathematics'], ['/learn/rrb-ntpc/reasoning', 'RRB NTPC General Intelligence and Reasoning']],
  },
  'IBPS PO': {
    slug: 'ibps-po-exam-pattern',
    h1: 'IBPS PO prelims exam pattern and free practice sets',
    title: 'IBPS PO Prelims Exam Pattern and Free Practice | Tutor49',
    description: 'IBPS PO prelims pattern: 100 questions, 100 marks, 60 minutes with each test timed separately, and one fourth of a question\'s marks deducted for a wrong answer.',
    intro: 'The IBPS PO preliminary examination has 100 questions carrying 100 marks in 60 minutes, split into three separately timed tests: English Language 30 questions in 20 minutes, Quantitative Aptitude 35 questions in 20 minutes, and Reasoning Ability 35 questions in 20 minutes. A wrong answer costs one fourth of the marks assigned to that question, and there is a minimum cut-off in each test as well as an overall one. Every number here comes from the IBPS notification for CRP PO/MT-XVI, checked on 19 December 2026.',
    note: 'Each test is locked when its 20 minutes end, so minutes cannot be carried between tests. Prelims is followed by the main examination and then the interview.',
    papers: [paper('IBPS PO', 'Preliminary examination, separately timed tests', (r) => r[0] + ' (' + r[3] + ')')],
    practice: [['/learn/ibps-po', 'All IBPS PO practice sets'], ['/learn/ibps-po/quantitative-aptitude', 'IBPS PO Quantitative Aptitude'], ['/learn/ibps-po/reasoning', 'IBPS PO Reasoning Ability']],
  },
  'UGC NET': {
    slug: 'ugc-net-exam-pattern',
    h1: 'UGC NET exam pattern and free practice sets',
    title: 'UGC NET Exam Pattern, Paper 1 and Paper 2 | Tutor49',
    description: 'UGC NET pattern: 150 questions, 300 marks, 3 hours for both papers together, 2 marks per question and no negative marking. Free UGC NET Paper 1 practice sets.',
    intro: 'UGC NET is a computer-based test of two papers sat in one three-hour sitting with no break. Paper 1 is general: 50 questions worth 100 marks. Paper 2 is the subject paper: 100 questions worth 200 marks, with 85 subjects to choose from. Every question carries 2 marks and nothing is deducted for a wrong answer. Every number here comes from the NTA UGC-NET examination page and information bulletin, checked on 19 December 2026.',
    note: 'NTA listed 14 to 19 December 2026 as the exam window for the current cycle, with registration closed on 14 October 2026. Each cycle is announced separately on ugcnet.nta.nic.in.',
    papers: [paper('UGC NET', 'Paper 1 and Paper 2, one sitting')],
    practice: [['/learn/ugc-net', 'All UGC NET practice sets'], ['/learn/ugc-net/paper-1', 'UGC NET Paper 1 practice sets']],
  },
};

const SOURCES = {
  'SSC CGL': ['https://ssc.gov.in/', 'SSC scheme of examination for CGL (ssc.gov.in), checked 19 December 2026'],
  'SSC MTS': ['https://ssc.gov.in/', 'SSC scheme of examination for MTS (Non-Technical) (ssc.gov.in), checked 19 December 2026'],
  'SSC GD': ['https://ssc.gov.in/', 'SSC notice for Constable (GD) 2026, scheme of examination (ssc.gov.in), checked 19 December 2026'],
  'RRB NTPC': ['https://rrb.indianrailways.gov.in/', 'RRB CEN No. 06/2026 (NTPC graduate), scheme of examination, checked 19 December 2026'],
  'IBPS PO': ['https://www.ibps.in/', 'IBPS notification for CRP PO/MT-XVI (ibps.in), checked 19 December 2026'],
  'UGC NET': ['https://ugcnet.nta.nic.in/', 'NTA UGC-NET examination page and information bulletin, checked 19 December 2026'],
};

for (const [exam, copy] of Object.entries(SIX)) {
  const g = guide(exam);
  EXAM_PATTERNS.push({ exam, source: SOURCES[exam], faqs: faqsOf(exam), ...copy });
}

export const patternBySlug = (slug) => EXAM_PATTERNS.find((e) => e.slug === slug);

