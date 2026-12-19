// Exam pattern data, kept in plain JS so the prerender script can import it without a JSX loader.
export const EXAM_PATTERNS = [
  {
    slug: 'ctet-exam-pattern',
    exam: 'CTET',
    h1: 'CTET exam pattern and free practice sets',
    title: 'CTET Exam Pattern, Paper 1 and 2, and Free Practice | Tutor49',
    description: 'CTET Paper 1 and Paper 2 pattern: 150 questions, 150 marks, 150 minutes, no negative marking, 60 per cent to qualify. Plus free CTET practice sets with answers explained.',
    intro: 'The Central Teacher Eligibility Test is conducted by CBSE. Paper 1 is for teaching classes 1 to 5 and Paper 2 for classes 6 to 8. Both papers carry 150 questions and 150 marks in 150 minutes, with 1 mark per question and no negative marking. A candidate needs 60 per cent, which is 90 marks, to qualify; reserved categories need 55 per cent, which is 82 marks.',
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
      ['What is the CTET qualifying mark?', '90 out of 150, which is 60 per cent, for the general category. Reserved categories need 82 out of 150, which is 55 per cent.'],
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

export const patternBySlug = (slug) => EXAM_PATTERNS.find((e) => e.slug === slug);
