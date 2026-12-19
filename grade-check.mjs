import { readFileSync } from 'node:fs';
import { quizScore } from './src/learner-content.js';

const qs = JSON.parse(readFileSync('/tmp/fe/new-set.json', 'utf8'));
const quiz = { id: 'rrb-maths-2', title: 'x', minutes: 30, marks: 1, negativeMarks: 1 / 3, questions: qs.map((q, i) => ({ ...q, id: 'rrb-maths-2:' + i })) };

// Synthetic sheet: first 20 right, next 5 wrong (pick a different option), last 5 unanswered.
const answers = {};
for (let i = 0; i < 20; i++) answers[quiz.questions[i].id] = quiz.questions[i].answer;
for (let i = 20; i < 25; i++) answers[quiz.questions[i].id] = (quiz.questions[i].answer + 1) % 4;
const st = quizScore(quiz, answers);
const expected = 20 - 5 * (1 / 3);
console.log('site scoring:', JSON.stringify({ correct: st.correct, incorrect: st.incorrect, unanswered: st.unanswered, score: st.score, max: st.max }));
console.log('expected score:', expected.toFixed(6), '| got:', Number(st.score).toFixed(6), '| match:', Math.abs(st.score - expected) < 0.01);
console.log('score equals correct minus a third per wrong answer:', Math.abs(st.score - (st.correct - st.incorrect / 3)) < 0.01);

// Cross-check with the backend's own grade() lifted straight out of the route file.
const src = readFileSync('/tmp/be/learner-account-routes.js', 'utf8');
const start = src.indexOf('function grade(');
const body = src.slice(start, src.indexOf('\n', src.indexOf('return {', start)));
const grade = new Function('q', 'answers', body.slice(body.indexOf('{') + 1, body.lastIndexOf('}')) ) ;
const att = { marks: 1, negativeMarks: 1 / 3, questions: qs };
const arr = quiz.questions.map((q, i) => (i < 20 ? q.answer : i < 25 ? (q.answer + 1) % 4 : null));
const g = grade(att, arr);
console.log('backend grade():', JSON.stringify(g));
console.log('both agree:', Math.abs(g.score - st.score) < 0.01);
