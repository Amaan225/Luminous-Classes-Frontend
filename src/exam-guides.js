// Per-exam guide copy for /learn/<exam>[/<subject>] pages.
// Every pattern fact here was read from the official document named in `source`, on the date in `checked`.
// Nothing is inferred: where an official document does not state something, the field is left out and the
// handover notes it. Rendered by LearnSeoPage.jsx. Plain JS so the prerender can import it.
export const EXAM_GUIDES = {
  'SSC CGL': {
    source: 'the SSC scheme of examination for CGL (ssc.gov.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '100 in Tier 1'],
      ['Marks', '200'],
      ['Time', '60 minutes'],
      ['Negative marking', '0.50 for each wrong answer'],
      ['Paper language', 'English and Hindi, except English Comprehension'],
      ['Exam date', 'not stated in the scheme document'],
    ],
    pattern: {
      title: 'SSC CGL Tier 1 sections',
      head: ['Section', 'Questions', 'Marks'],
      rows: [
        ['General Intelligence and Reasoning', '25', '50'],
        ['General Awareness', '25', '50'],
        ['Quantitative Aptitude', '25', '50'],
        ['English Comprehension', '25', '50'],
      ],
      note: 'Tier 1 is the first of two computer-based tiers. Every question carries 2 marks and a wrong answer costs 0.50. Candidates eligible for a scribe get 1 hour 20 minutes.',
    },
    sections: {
      'Quantitative Aptitude': {
        inPaper: '25 questions, 50 marks in Tier 1',
        covers: ['Number system', 'Percentage and ratio', 'Average, profit and loss', 'Simple and compound interest', 'Time, speed and distance', 'Time and work', 'Mensuration', 'Data interpretation'],
        approach: 'Twenty-five questions in a 60-minute paper with four sections means roughly 15 minutes for this one. That is time to do the arithmetic questions you can see the route to and skip the long DI set until the rest is answered, because a wrong answer costs a quarter of what a right one earns.',
      },
      'Reasoning': {
        inPaper: '25 questions, 50 marks as General Intelligence and Reasoning in Tier 1',
        covers: ['Analogies', 'Classification', 'Series, number and letter', 'Coding and decoding', 'Blood relations', 'Direction and ranking', 'Syllogism', 'Mathematical operations'],
        approach: 'Reasoning is the section where speed is learned rather than improvised: series and coding questions repeat their mechanics across papers, so timed repetition of 25 at a time is worth more than reading theory. Aim to finish in 12 minutes and leave the cushion for quant.',
      },
      'English': {
        inPaper: '25 questions, 50 marks as English Comprehension in Tier 1',
        covers: ['Reading comprehension', 'Error spotting', 'Sentence improvement', 'Fill in the blanks', 'Idioms and phrases', 'One-word substitution', 'Synonyms and antonyms', 'Spelling'],
        approach: 'This is the only section set in English alone. The comprehension passage is usually the longest single block in the paper, so read the questions before the passage and answer the grammar items first.',
      },
      'General Awareness': {
        inPaper: '25 questions, 50 marks in Tier 1',
        covers: ['History', 'Polity and Constitution', 'Geography', 'Economy', 'General science', 'Static general knowledge', 'Current events of the past year'],
        approach: 'General Awareness is recall, not reasoning, so it is the cheapest section to score in if the facts are there and the most expensive to guess in if they are not: at 0.50 a wrong answer, four blind guesses cost two marks. Revise static facts first, because current affairs changes every cycle.',
      },
      'General Studies (GS)': {
        inPaper: 'no separate GS section: the syllabus is examined inside General Awareness in Tier 1',
        covers: ['History', 'Polity', 'Geography', 'Economy', 'Science'],
        approach: 'SSC does not print a General Studies section in Tier 1. What coaching calls GS is the static half of the General Awareness section, so practise it there and treat this page as the static-facts drill that sits inside that section.',
      },
    },
    howTo: [
      'A sectional set of 25 questions in 15 minutes is the honest unit of practice for Tier 1, because that is what one section of the real paper feels like. Take it without pausing, then read every explanation, including for the questions you got right by elimination.',
      'The full 100-question paper is the second step, not the first. Until a section is consistently above 70 per cent in 15 minutes, a full mock mostly measures how you spend time rather than what you know.',
    ],
    faqs: [
      ['How many questions are in SSC CGL Tier 1?', '100 questions in four sections of 25, carrying 200 marks in 60 minutes. Each question is worth 2 marks.'],
      ['Is there negative marking in SSC CGL?', 'Yes. 0.50 is deducted for each wrong answer in Tier 1, so a blind guess across four options is close to break-even and a guess after eliminating one option is worth taking.'],
      ['What is the SSC CGL Tier 1 exam date?', 'The scheme of examination sets the pattern, not the date. SSC announces each cycle separately on ssc.gov.in, and the date for the next Tier 1 is not stated in the scheme document.'],
      ['Does clearing Tier 1 finish the selection?', 'No. Tier 2 follows for candidates who clear Tier 1, and the final merit list is drawn from Tier 2. Tier 1 decides whether you get to sit it.'],
    ],
  },
  'SSC CHSL': {
    source: 'the SSC scheme of examination for CHSL (ssc.gov.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '100 in Tier 1'],
      ['Marks', '200'],
      ['Time', '60 minutes'],
      ['Negative marking', '0.50 for each wrong answer'],
      ['Paper language', 'English and Hindi'],
      ['Exam date', 'not stated in the scheme document'],
    ],
    pattern: {
      title: 'SSC CHSL Tier 1 parts',
      head: ['Part', 'Questions', 'Marks'],
      rows: [
        ['English Language (Basic Knowledge)', '25', '50'],
        ['General Intelligence', '25', '50'],
        ['Quantitative Aptitude (Basic Arithmetic Skill)', '25', '50'],
        ['General Awareness', '25', '50'],
      ],
      note: 'The scheme prints no fixed order for the four parts and no rule about locking a part once started; it gives one 60-minute duration for the paper. Scribe-eligible candidates get 80 minutes.',
    },
    sections: {
      'Quantitative Aptitude': {
        inPaper: '25 questions, 50 marks, called Quantitative Aptitude (Basic Arithmetic Skill) in Tier 1',
        covers: ['Number system', 'Percentage', 'Ratio and proportion', 'Average', 'Profit and loss', 'Interest', 'Time and work', 'Speed and distance', 'Mensuration'],
        approach: 'The word basic in the official name is a promise: CHSL arithmetic stays at school level and the paper rewards accuracy over cleverness. Twenty-five questions in about 15 minutes with a 0.50 penalty means skipping anything that needs more than a minute of setup.',
      },
      'Reasoning': {
        inPaper: '25 questions, 50 marks as General Intelligence in Tier 1',
        covers: ['Analogy', 'Classification', 'Series', 'Coding and decoding', 'Blood relations', 'Direction sense', 'Ranking', 'Syllogism'],
        approach: 'General Intelligence in CHSL is the most predictable section in the paper. Learn the eight question types, then practise them against a clock: at 2 marks a question this is where a fast, careful candidate buys time for English.',
      },
      'English': {
        inPaper: '25 questions, 50 marks as English Language (Basic Knowledge) in Tier 1',
        covers: ['Reading comprehension', 'Error spotting', 'Sentence improvement', 'Fill in the blanks', 'Idioms', 'One-word substitution', 'Synonyms and antonyms', 'Spelling'],
        approach: 'Basic Knowledge means grammar rules and vocabulary, not literary reading. Error spotting and fill in the blanks reward knowing the twenty rules that recur; comprehension rewards reading the questions first.',
      },
      'General Awareness': {
        inPaper: '25 questions, 50 marks in Tier 1',
        covers: ['History', 'Polity', 'Geography', 'Economy', 'Science', 'Static general knowledge', 'Current events'],
        approach: 'Twenty-five recall questions in a 60-minute paper: answer the ones you know immediately, mark the doubtful ones, and come back only if time is left. Guessing four options blind costs 0.50 each.',
      },
    },
    howTo: [
      'Take one part at a time in 15 minutes, because that is the pace the real 60-minute paper imposes on four equal parts. Read the explanation for every question afterwards, including the ones you answered correctly.',
      'The 100-question paper is the check, not the training. Use it once a part is steady, and use it to rehearse the order you will answer the four parts in, since the official scheme does not prescribe one.',
    ],
    faqs: [
      ['How many questions are in SSC CHSL Tier 1?', '100 questions in four parts of 25, for 200 marks in 60 minutes. Each question carries 2 marks.'],
      ['Is there negative marking in SSC CHSL?', 'Yes, 0.50 for each wrong answer. With four options a blind guess is close to break-even, so a guess after ruling out one option is worth making.'],
      ['What is the SSC CHSL Tier 1 exam date?', 'The scheme of examination does not carry a date. SSC publishes the cycle and its dates on ssc.gov.in.'],
      ['Is Tier 1 the whole exam?', 'No. Tier 2 follows for shortlisted candidates, and the final merit is drawn from it.'],
    ],
  },
  'SSC MTS': {
    source: 'the SSC scheme of examination for MTS (Non-Technical) (ssc.gov.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '90 across two sessions'],
      ['Marks', '270'],
      ['Time', '45 minutes per session'],
      ['Negative marking', 'none in Session 1'],
      ['Sessions', 'Session 1 reasoning and numerical ability, Session 2 general awareness and English'],
      ['Exam date', 'not stated in the scheme document'],
    ],
    pattern: {
      title: 'SSC MTS sessions',
      head: ['Session', 'Part', 'Questions', 'Marks'],
      rows: [
        ['Session 1', 'Numerical and Mathematical Ability', '20', '60'],
        ['Session 1', 'Reasoning Ability and Problem Solving', '20', '60'],
        ['Session 2', 'General Awareness', '25', '75'],
        ['Session 2', 'English Language and Comprehension', '25', '75'],
      ],
      note: 'Each session runs 45 minutes for all its parts together, and 60 minutes for candidates eligible for a scribe. Every question carries 3 marks, which is what makes a 20-question set worth 60.',
    },
    sections: {
      'Quantitative Aptitude': {
        inPaper: '20 questions, 60 marks as Numerical and Mathematical Ability in Session 1',
        covers: ['Number system', 'Percentage', 'Average', 'Ratio', 'Profit and loss', 'Interest', 'Time and work', 'Speed and distance', 'Mensuration basics'],
        approach: 'MTS arithmetic is the most forgiving of the SSC papers: no penalty for a wrong answer in Session 1, so there is no reason to leave a question blank. The 3-marks-per-question weight also means one careless slip costs more than in a 1-mark paper, so check the calculation before moving on.',
      },
    },
    howTo: [
      'Practise 20 questions in 20 to 25 minutes, then go back over every wrong answer. With no penalty in Session 1 the useful skill is not elimination but finishing, so the clock matters more than caution.',
      'Session 1 gives 45 minutes to numerical ability and reasoning together, so a numerical set should not eat more than half of it in the real paper.',
    ],
    faqs: [
      ['How many questions are in SSC MTS?', '90 in all: 40 in Session 1 (numerical and mathematical ability, and reasoning) and 50 in Session 2 (general awareness, and English language and comprehension).'],
      ['Is there negative marking in SSC MTS?', 'Session 1 carries no penalty for a wrong answer, so attempt every question. The penalty rule for Session 2 is set in the current notice on ssc.gov.in.'],
      ['How long is each SSC MTS session?', '45 minutes per session, or 60 minutes for candidates eligible for a scribe. The time covers all parts inside that session.'],
      ['What is the SSC MTS exam date?', 'The scheme of examination does not carry dates. SSC announces the cycle on ssc.gov.in.'],
    ],
  },
  'SSC GD': {
    source: 'the SSC notice for Constable (GD) 2026, scheme of examination (ssc.gov.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '80 in one paper'],
      ['Marks', '160'],
      ['Time', '60 minutes'],
      ['Negative marking', '0.25 for each wrong answer'],
      ['Paper language', 'English, Hindi and 13 regional languages'],
      ['Exam date', 'not stated in the notice'],
    ],
    pattern: {
      title: 'SSC GD computer-based examination',
      head: ['Part', 'Questions', 'Marks'],
      rows: [
        ['General Intelligence and Reasoning', '20', '40'],
        ['General Knowledge and General Awareness', '20', '40'],
        ['Elementary Mathematics', '20', '40'],
        ['English or Hindi', '20', '40'],
      ],
      note: 'One objective paper of 80 questions at 2 marks each. Clearing it is not the end: the physical standard and physical efficiency tests, the medical examination and document verification follow, and the physical tests are run by the CAPFs.',
    },
    sections: {
      'Quantitative Aptitude': {
        inPaper: '20 questions, 40 marks as Elementary Mathematics',
        covers: ['Number system', 'Whole numbers, decimals and fractions', 'Percentage', 'Ratio and proportion', 'Average', 'Profit and loss', 'Time, work and distance', 'Mensuration', 'Basic interest'],
        approach: 'Elementary is the operative word: the paper stays at class 10 arithmetic and the marks come from finishing accurately, not from hard questions. At 2 marks a question and 0.25 off for a wrong one, a guess after eliminating two options is clearly worth taking.',
      },
    },
    howTo: [
      'A 20-question set in 15 minutes matches the size and share of the maths part in the real paper. Take it, then read every explanation: the maths here rewards the topics you can do without writing much down.',
      'The written paper is only the first stage. Practise in the knowledge that the physical tests decide selection after it, so the written score is worth chasing only alongside the physical preparation.',
    ],
    faqs: [
      ['How many questions are in the SSC GD exam?', '80 questions carrying 160 marks in 60 minutes, in four parts of 20 questions: reasoning, general knowledge and awareness, elementary mathematics, and English or Hindi.'],
      ['Is there negative marking in SSC GD?', 'Yes, 0.25 for each wrong answer against 2 marks for a correct one.'],
      ['Which language is the SSC GD paper in?', 'English, Hindi and 13 regional languages, so candidates can attempt it in the language they studied in.'],
      ['What is the SSC GD exam date?', 'The notice sets the pattern and the stages. SSC publishes the examination dates for each cycle on ssc.gov.in.'],
    ],
  },
  'RRB NTPC': {
    source: 'RRB CEN No. 06/2026 (NTPC graduate), scheme of examination (rrb.indianrailways.gov.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '100 in the first stage CBT'],
      ['Marks', '100, one per question'],
      ['Time', '90 minutes'],
      ['Negative marking', 'one third of a mark for each wrong answer'],
      ['Stages', 'first stage CBT, second stage CBT, then document verification and medical'],
      ['Exam date', 'not stated in the CEN; RRBs publish CBT dates later'],
    ],
    pattern: {
      title: 'RRB NTPC first stage CBT',
      head: ['Section', 'Questions', 'Marks'],
      rows: [
        ['General Awareness', '40', '40'],
        ['Mathematics', '30', '30'],
        ['General Intelligence and Reasoning', '30', '30'],
      ],
      note: 'One 90-minute paper common to every post in the CEN, with 120 minutes for candidates eligible for a scribe. CEN 06/2026 carries 3,548 vacancies across the graduate posts, and applications closed on 6 November 2026.',
    },
    sections: {
      'Quantitative Aptitude': {
        inPaper: '30 questions, 30 marks as Mathematics in the first stage CBT',
        covers: ['Number system', 'Decimals and fractions', 'LCM and HCF', 'Ratio and proportion', 'Percentage', 'Mensuration', 'Time and work', 'Time and distance', 'Profit and loss', 'Elementary algebra and geometry', 'Trigonometry basics'],
        approach: 'Thirty maths questions in a 90-minute paper that also carries 40 general awareness questions: the maths is where time disappears. One third of a mark off per wrong answer still favours a reasoned guess, but not a blind one.',
      },
      'Reasoning': {
        inPaper: '30 questions, 30 marks as General Intelligence and Reasoning in the first stage CBT',
        covers: ['Analogies', 'Completion of number and alphabet series', 'Coding and decoding', 'Mathematical operations', 'Relationships', 'Syllogism', 'Jumbling', 'Data sufficiency', 'Venn diagrams', 'Puzzles and seating'],
        approach: 'Reasoning is the section most likely to be finished early, and the 90-minute paper rewards banking that time for maths. Practise 30 questions against 25 minutes rather than the full paper time.',
      },
      'General Awareness': {
        inPaper: '40 questions, 40 marks in the first stage CBT, the largest section',
        covers: ['Current events', 'Indian history', 'Geography', 'Polity and Constitution', 'Economy', 'General science', 'Static general knowledge'],
        approach: 'General Awareness is 40 of the 100 questions, so it decides more of the paper than maths or reasoning. Static facts are worth revising first because current affairs is a moving target and the CEN is a long cycle.',
      },
    },
    howTo: [
      'Take a 30-question sectional set in the time it would get inside a 90-minute paper, which is about 25 minutes. Then take the full 100-question paper to feel how the three sections compete for time.',
      'Scores here are shown to two decimal places because one third of a mark is real: the penalty is what separates a 78 from a 74 over 100 questions.',
    ],
    faqs: [
      ['How many questions are in RRB NTPC CBT 1?', '100 questions carrying 1 mark each in 90 minutes: 40 general awareness, 30 mathematics and 30 general intelligence and reasoning.'],
      ['Is there negative marking in RRB NTPC?', 'Yes. One third of a mark is deducted for every wrong answer in the CBTs, and marks are normalised across shifts.'],
      ['How long is the RRB NTPC CBT 1?', '90 minutes, or 120 minutes for candidates eligible for a scribe.'],
      ['What is the RRB NTPC exam date?', 'CEN 06/2026 does not fix a CBT date. RRBs publish the CBT schedule and city details later on the official RRB sites.'],
    ],
  },
  'IBPS PO': {
    source: 'the IBPS notification for CRP PO/MT-XVI (ibps.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '100 in the preliminary examination'],
      ['Marks', '100'],
      ['Time', '60 minutes, separately timed for each test'],
      ['Negative marking', 'one fourth of the marks assigned to that question'],
      ['Stages', 'preliminary, main, then interview'],
      ['Exam date', 'the notification carries the tentative calendar; check ibps.in'],
    ],
    pattern: {
      title: 'IBPS PO preliminary examination',
      head: ['Test', 'Questions', 'Marks', 'Time'],
      rows: [
        ['English Language', '30', '30', '20 minutes'],
        ['Quantitative Aptitude', '35', '30', '20 minutes'],
        ['Reasoning Ability', '35', '40', '20 minutes'],
      ],
      note: 'Each test is timed separately and you cannot borrow minutes from another one, and there is a minimum cut-off in each test as well as an overall one. CRP PO/MT-XVI recruits for vacancies of 2027-28.',
    },
    sections: {
      'Quantitative Aptitude': {
        inPaper: '35 questions, 30 marks, 20 minutes in the preliminary examination',
        covers: ['Simplification and approximation', 'Number series', 'Quadratic equations', 'Percentage', 'Ratio and proportion', 'Average', 'Profit and loss', 'Interest', 'Time and work', 'Speed and distance', 'Data interpretation'],
        approach: 'Thirty-five questions in 20 minutes is under 35 seconds each, which is why prelims quant is a speed test rather than a maths test: pick the eight or ten questions you can do in two steps, do those first, and let the DI set go if it is heavy. A wrong answer costs a quarter of the question\'s marks.',
      },
    },
    howTo: [
      'Take a 20-minute set and count how many questions you left, not only how many you got right. In a separately timed test with a sectional cut-off, an unattempted question is as expensive as a wrong one for clearing the cut-off, but cheaper for the score.',
      'The main examination is a different paper with a descriptive component. Practise prelims sets for speed now, and treat main as a separate preparation once prelims is behind you.',
    ],
    faqs: [
      ['How many questions are in IBPS PO prelims?', '100 questions carrying 100 marks in 60 minutes: English 30, quantitative aptitude 35 and reasoning 35, each with its own timer.'],
      ['Is there negative marking in IBPS PO?', 'Yes. One fourth of the marks assigned to a question is deducted for a wrong answer, and a blank answer costs nothing.'],
      ['Are the sections timed separately?', 'Yes. Each test has its own 20 minutes and a candidate cannot move to the next test early or return to a closed one.'],
      ['When is the IBPS PO prelims exam?', 'IBPS sets the calendar for each CRP in the notification and confirms dates on ibps.in. The notification for CRP PO/MT-XVI carries the tentative schedule.'],
    ],
  },
  'UGC NET': {
    source: 'the NTA UGC-NET examination page and information bulletin (examination.nta.gov.in, ugcnet.nta.nic.in)',
    checked: '19 December 2026',
    facts: [
      ['Questions', '150: Paper 1 has 50 and Paper 2 has 100'],
      ['Marks', '300, at 2 marks per question'],
      ['Time', '3 hours for both papers together'],
      ['Negative marking', 'none'],
      ['Mode', 'computer-based test'],
      ['Exam window', 'NTA listed 14 to 19 December 2026 for the current cycle'],
    ],
    pattern: {
      title: 'UGC NET papers',
      head: ['Paper', 'Questions', 'Marks'],
      rows: [
        ['Paper 1, general', '50', '100'],
        ['Paper 2, subject', '100', '200'],
      ],
      note: 'Both papers are sat in one three-hour sitting with no break and no separate timer for either paper. There are 85 subjects for Paper 2. The exam is conducted in computer-based mode.',
    },
    sections: {
      'Reasoning': {
        inPaper: 'part of Paper 1, the 50-question general paper',
        covers: ['Logical reasoning', 'Mathematical reasoning and aptitude', 'Data interpretation', 'Series and patterns', 'Comprehension-based reasoning'],
        approach: 'Paper 1 gives 50 questions in a 150-question, three-hour paper, so a Paper 1 question is worth about three and a half minutes of the sitting once Paper 2 is accounted for. With no negative marking, there is no reason to leave a reasoning question blank.',
      },
      'Teaching and Research Aptitude': {
        inPaper: 'part of Paper 1, the 50-question general paper',
        covers: ['Teaching aptitude', 'Research aptitude', 'Comprehension', 'Communication', 'Information and communication technology', 'Higher education system'],
        approach: 'This is the part of Paper 1 that candidates from a non-education background most often neglect, and it is also the part where the syllabus is short enough to revise completely. No negative marking means attempt every question.',
      },
    },
    howTo: [
      'A 50-question Paper 1 set with a 50 to 60 minute timer is a fair practice unit, even though the real sitting has no separate Paper 1 timer: it is the only way to see whether Paper 1 is eating time that Paper 2 needs.',
      'The full 150-question paper is worth taking once, because a three-hour sitting with no break is its own skill. Both papers count towards the same aggregate against the cut-off for your subject and category.',
    ],
    faqs: [
      ['How many questions are in UGC NET?', '150: Paper 1 has 50 questions worth 100 marks and Paper 2 has 100 questions worth 200 marks.'],
      ['Is there negative marking in UGC NET?', 'No. Two marks are awarded for each correct answer and nothing is deducted for a wrong one, so every question should be attempted.'],
      ['How long is the UGC NET exam?', 'Three hours for both papers together, with no break between them.'],
      ['When is the UGC NET exam?', 'NTA listed the current cycle\'s exam window as 14 to 19 December 2026, with registration closed on 14 October 2026. Each cycle is announced separately on ugcnet.nta.nic.in.'],
    ],
  },
  'CTET': {
    source: 'CBSE\'s CTET pattern as published on ctet.nic.in',
    checked: '19 December 2026',
    facts: [
      ['Questions', '150 in each paper'],
      ['Marks', '150, at 1 mark per question'],
      ['Time', '150 minutes'],
      ['Negative marking', 'none'],
      ['Qualifying marks', '90 of 150 (60 per cent); 82 of 150 (55 per cent) for reserved categories'],
      ['Exam date', 'CBSE announces each cycle separately'],
    ],
    pattern: {
      title: 'CTET papers',
      head: ['Paper', 'Section', 'Questions'],
      rows: [
        ['Paper 1, classes 1 to 5', 'Child Development and Pedagogy', '30'],
        ['Paper 1, classes 1 to 5', 'Language 1', '30'],
        ['Paper 1, classes 1 to 5', 'Language 2', '30'],
        ['Paper 1, classes 1 to 5', 'Mathematics', '30'],
        ['Paper 1, classes 1 to 5', 'Environmental Studies', '30'],
        ['Paper 2, classes 6 to 8', 'Child Development and Pedagogy', '30'],
        ['Paper 2, classes 6 to 8', 'Language 1', '30'],
        ['Paper 2, classes 6 to 8', 'Language 2, English, Urdu or Sanskrit', '30'],
        ['Paper 2, classes 6 to 8', 'Mathematics and Science, or Social Studies and Social Science', '60'],
      ],
      note: 'One 150-minute sitting per paper with no separate timer for any section, and no penalty for a wrong answer, so the only way to lose marks is to leave questions blank.',
    },
    sections: {
      'Mathematics': {
        inPaper: '30 questions in Paper 1',
        covers: ['Number and number system', 'Geometry and shapes', 'Measurement', 'Data handling', 'Patterns', 'Pedagogy of mathematics'],
        approach: 'The content half is class 5 to 8 mathematics, which most candidates already know; the marks that separate candidates sit in the pedagogy questions, which ask how a child learns a concept rather than how to compute it.',
      },
      'Child Development and Pedagogy': {
        inPaper: '30 questions in both Paper 1 and Paper 2',
        covers: ['Growth and development', 'Learning and cognition', 'Theories of development', 'Assessment and evaluation', 'Learning difficulties', 'Pedagogy and teaching methods'],
        approach: 'This is the one section common to both papers, and the one where an answer can usually be reasoned out from how children actually behave in a classroom. Read each question as a teacher, not as a psychologist.',
      },
      'English': {
        inPaper: '30 questions as Language 2 in Paper 1, or Language 1 if you choose it',
        covers: ['Reading comprehension', 'Grammar and usage', 'Vocabulary', 'Language acquisition and learning', 'Principles of language teaching', 'Assessment of language'],
        approach: 'Half the section is comprehension and grammar, half is pedagogy of language teaching. Candidates who read only the grammar half lose the easiest marks in the paper, because the pedagogy questions reward classroom sense rather than memory.',
      },
      'Hindi': {
        inPaper: '30 questions as Language 1 or Language 2',
        covers: ['अपठित गद्यांश', 'व्याकरण', 'शब्द ज्ञान', 'भाषा अर्जन और अधिगम', 'भाषा शिक्षण के सिद्धांत', 'भाषा का आकलन'],
        approach: 'The comprehension passage and grammar carry the marks most candidates can get; the pedagogy questions ask how a child acquires language and how a teacher assesses it. Attempt the passage last if reading speed is a problem.',
      },
      'Environmental Studies': {
        inPaper: '30 questions in Paper 1',
        covers: ['Family and friends', 'Food', 'Shelter', 'Water', 'Travel', 'Things we make and do', 'Plants and animals', 'Pedagogy of EVS'],
        approach: 'EVS content is drawn from the primary syllabus, so the questions are about everyday things rather than facts to memorise. The pedagogy half asks how to teach them, which is where a candidate who has taught or observed a primary class has an advantage.',
      },
    },
    howTo: [
      'A 30-question section in 30 minutes is the right practice unit: it is one section of the real paper, and the real paper gives 150 minutes for five such sections.',
      'Because there is no negative marking, the only real enemy is a blank answer. Practise finishing, then review explanations to see which pedagogy answers you got right for the wrong reason.',
    ],
    faqs: [
      ['How many questions are in CTET Paper 1?', '150 questions carrying 150 marks in 150 minutes: 30 each from child development and pedagogy, language 1, language 2, mathematics and environmental studies.'],
      ['Is there negative marking in CTET?', 'No. One mark for a correct answer and nothing deducted for a wrong one, so attempt every question.'],
      ['What is the CTET qualifying mark?', '90 out of 150, which is 60 per cent, for the general category. Reserved categories need 82, which is 55 per cent.'],
      ['When is the CTET exam?', 'CBSE announces each cycle separately on ctet.nic.in. This page describes the pattern, not a date for the next cycle.'],
    ],
  },
  'UPTET': {
    source: 'UPESSC Advertisement No. 10/2026, published 24.11.2026, sections 9-1, 9-2 and 10',
    checked: '24 December 2026',
    facts: [
      ['Questions', '150 in each paper'],
      ['Marks', '150, at 1 mark per question'],
      ['Time', '150 minutes'],
      ['Negative marking', 'none'],
      ['Answer sheet', 'OMR: answers marked with a black ball-point pen, and a second mark or any correction fluid invalidates the sheet'],
      ['Exam dates', '26 and 27 February 2027'],
      ['Application window', '24 November to 23 December 2026'],
    ],
    pattern: {
      title: 'UPTET papers',
      head: ['Paper', 'Section', 'Questions'],
      rows: [
        ['Paper 1, classes 1 to 5', 'Child Development and Pedagogy', '30'],
        ['Paper 1, classes 1 to 5', 'Language 1, Hindi', '30'],
        ['Paper 1, classes 1 to 5', 'Language 2, English, Urdu or Sanskrit', '30'],
        ['Paper 1, classes 1 to 5', 'Mathematics', '30'],
        ['Paper 1, classes 1 to 5', 'Environmental Studies', '30'],
        ['Paper 2, classes 6 to 8', 'Child Development and Pedagogy', '30'],
        ['Paper 2, classes 6 to 8', 'Language 1', '30'],
        ['Paper 2, classes 6 to 8', 'Language 2', '30'],
        ['Paper 2, classes 6 to 8', 'Mathematics and Science, or Social Studies and Social Science', '60'],
      ],
      note: 'The advertisement prescribes a 150-minute total and no section-wise timer, and no penalty for a wrong answer. Dates can move, so confirm them on the UPESSC site before planning around them.',
    },
    sections: {
      'Mathematics': {
        inPaper: '30 questions in Paper 1',
        covers: ['Number and number system', 'Geometry', 'Measurement', 'Data handling', 'Patterns', 'Pedagogy of mathematics'],
        approach: 'UPTET maths is primary-level content plus pedagogy. With no negative marking and 150 minutes for 150 questions, the practical aim is to answer all 30 and spend the saved time on the pedagogy questions, which are the ones candidates most often misread.',
      },
      'Child Development and Pedagogy': {
        inPaper: '30 questions in both Paper 1 and Paper 2',
        covers: ['Growth and development', 'Learning and cognition', 'Theories of development', 'Assessment and evaluation', 'Learning difficulties', 'Pedagogy and teaching methods'],
        approach: 'The same section appears in both papers, so it is worth preparing once properly. Questions are usually classroom situations rather than definitions, and a candidate who has taught or observed a primary class has a real advantage here.',
      },
    },
    howTo: [
      'A 30-question section in 30 minutes is the practice unit: it is the pace of the real paper, 150 questions in 150 minutes.',
      'Take the full 150-question paper at least once before February: two and a half hours of continuous attention is the part candidates underestimate, and with no negative marking there is no reason to leave anything blank.',
    ],
    faqs: [
      ['How many questions are in UPTET Paper 1?', '150 questions carrying 150 marks in 150 minutes: 30 each from child development and pedagogy, language 1, language 2, mathematics and environmental studies.'],
      ['Is there negative marking in UPTET?', 'No. One mark for a correct answer and no deduction for a wrong one, so attempt every question you can reason through.'],
      ['When is the UPTET exam?', 'Advertisement No. 10/2026 lists 26 and 27 February 2027, with applications from 24 November to 23 December 2026. Confirm on the UPESSC site before you plan around it.'],
      ['Who conducts UPTET now?', 'The Uttar Pradesh Education Service Selection Commission (UPESSC), Prayagraj. It is not conducted by the board that ran earlier cycles, so read the current advertisement rather than an old one.'],
    ],
  },
};

export function guideFor(exam) {
  return EXAM_GUIDES[exam] || null;
}

export function sectionFor(exam, subject) {
  const g = EXAM_GUIDES[exam];
  if (!g || !subject) return null;
  return g.sections?.[subject] || null;
}
