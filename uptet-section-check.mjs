// Local check of the results screen's per-section scoring for the UPTET Paper 1 set.
// Uses the site's own quizScore and the same grouping expression the results page uses,
// against the exact JSON the importer would upload. No network, no account, nothing published.
import { readFileSync } from 'node:fs';
import { quizScore, markText } from './src/learner-content.js';

const raw = JSON.parse(readFileSync('/tmp/uptet-normalized.json', 'utf8'));
const id = 'testset';
// Same shape the learner portal builds at start(): questions get ids and keep their section.
const snapshot = {
  id,
  title: raw.title,
  minutes: raw.minutes,
  marks: raw.marks,
  negativeMarks: raw.negativeMarks,
  ...(raw.sectionMarks ? { sectionMarks: raw.sectionMarks } : {}),
  ...(raw.sectionNegativeMarks ? { sectionNegativeMarks: raw.sectionNegativeMarks } : {}),
  questions: raw.questions.map((q, i) => ({ ...q, id: `${id}:${i}` })),
};
const Q = snapshot.questions;

// The results page grouping, copied from LearnerPortal.jsx.
const sections = [...new Set(Q.map((x) => x.section).filter(Boolean))];
const perSection = (answers) =>
  sections.map((sec) => {
    const st = quizScore(snapshot, answers, Q.filter((x) => x.section === sec));
    return [sec, st.score, st.max, st.correct, st.total];
  });

console.log('Distinct section labels:', sections.length);
for (const s of sections) console.log(`  - "${s}": ${Q.filter((q) => q.section === s).length} questions`);
console.log('\nmarkText:', markText(snapshot).slice(0, 120));

// Sheet 1: everything correct.
const allRight = Object.fromEntries(Q.map((q) => [q.id, q.answer]));
// Sheet 2: one section right, one wrong, one half right, one blank, one right.
const mixed = {};
for (const q of Q) {
  if (q.section === 'Child Development and Pedagogy') mixed[q.id] = q.answer;
  else if (q.section === 'Hindi (Language I)') mixed[q.id] = (q.answer + 1) % 4;
  else if (q.section === 'Environmental Studies') mixed[q.id] = q.answer;
  else if (q.section === 'English (Language II)') {
    const i = Number(q.id.split(':')[1]);
    if (i >= 60 && i < 75) mixed[q.id] = q.answer; // first 15 of the 30 English questions
  }
}

for (const [name, answers, expect] of [
  ['all correct', allRight, { total: 150, per: 30 }],
  ['CDP right, Hindi wrong, English first 15 right, Maths blank, EVS right', mixed, { total: 75 }],
]) {
  const total = quizScore(snapshot, answers);
  const rows = perSection(answers);
  console.log(`\n${name}`);
  for (const [sec, score, max, correct, count] of rows) console.log(`  ${sec}: ${score}/${max} (${correct} of ${count})`);
  const sum = rows.reduce((t, r) => t + r[1], 0);
  console.log(`  overall: ${total.score}/${total.max}, correct ${total.correct}, incorrect ${total.incorrect}, unanswered ${total.unanswered}`);
  console.log(`  sections add up to the overall score: ${sum === total.score ? 'yes' : 'NO (' + sum + ')'}`);
  if (expect.total !== undefined) console.log(`  expected overall ${expect.total}: ${total.score === expect.total ? 'match' : 'MISMATCH'}`);
}

// A section label that drifts would split into extra groups, which is what the import guard prevents.
const drifted = [...new Set(Q.map((x) => (x.section === 'Hindi (Language I)' && Number(x.id.split(':')[1]) < 45 ? 'हिन्दी (भाषा प्रथम)' : x.section)))];
console.log(`\nIf 15 Hindi questions kept the writer's Devanagari label, the results page would show ${drifted.length} section groups instead of ${sections.length}.`);
