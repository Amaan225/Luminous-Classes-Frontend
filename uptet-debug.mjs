import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const set = JSON.parse(readFileSync('/tmp/uptet-normalized.json', 'utf8'));
const id = 'uptet-p1-full-mock-1';
const catalog = { notes: [], quizzes: [{ id, title: set.title, description: set.description, kind: set.kind, difficulty: '', topic: set.topic || '', minutes: set.minutes, marks: set.marks, negativeMarks: set.negativeMarks, questionCount: 150, levels: ['exam'], targets: ['UPTET'], subjects: set.subjects, published: true, updatedAt: '2026-12-12' }] };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1180, height: 1000 } });
page.on('console', (m) => console.log('console:', m.type(), m.text().slice(0, 200)));
page.on('requestfailed', (r) => console.log('failed:', r.url().slice(0, 120), r.failure()?.errorText));
page.on('response', (r) => { if (r.url().includes('/api/')) console.log('api:', r.status(), r.url().slice(0, 120)); });
await page.route('**/api/learn/catalog', (r) => r.fulfill({ json: catalog }));
await page.route(`**/api/learn/quizzes/${id}`, (r) => r.fulfill({ json: { ...set, id } }));

await page.goto('http://localhost:5199/learn?stage=exam&target=UPTET&subject=Child%20Development%20and%20Pedagogy&view=quizzes', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
const text = await page.locator('main').innerText();
console.log('--- main text ---');
console.log(text.slice(0, 1200));
await page.screenshot({ path: '/tmp/debug-quizzes.png', fullPage: false });
await browser.close();
