// Local render of the learner results screen for the UPTET Paper 1 set.
// Real app code, real set, mock catalogue, no account, nothing written anywhere.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const set = JSON.parse(readFileSync('/tmp/uptet-en-final.json', 'utf8'));
const id = 'uptet-p1-full-mock-1';
const catalog = { notes: [], quizzes: [{ id, title: set.title, description: set.description, kind: set.kind, difficulty: '', topic: set.topic || '', minutes: set.minutes, marks: set.marks, negativeMarks: set.negativeMarks, questionCount: 150, levels: ['exam'], targets: ['UPTET'], subjects: set.subjects, published: true, updatedAt: '2026-12-12' }] };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1180, height: 1100 } });
await page.addInitScript(() => {
  localStorage.setItem('t49-learn-profile-v1', JSON.stringify({ level: 'exam', target: 'UPTET', subject: 'Child Development and Pedagogy' }));
});
await page.route('**/api/learn/catalog', (r) => r.fulfill({ json: catalog }));
await page.route(`**/api/learn/quizzes/${id}`, (r) => r.fulfill({ json: { ...set, id } }));

await page.goto('http://localhost:5199/learn?view=quizzes', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /^next$/i }).click();
await page.getByText('Full Length Mocks').first().click();
const startBtn = page.getByRole('button', { name: new RegExp('Start practice: .*English Medium', 'i') }).first();
await startBtn.waitFor({ timeout: 15000 });
await startBtn.click();

const go = page.getByRole('button', { name: /start now/i });
await go.waitFor({ timeout: 15000 });
await page.screenshot({ path: '/downloads/uptet-brief-local.png' });
console.log('brief text:', (await page.locator('.learn-brief').innerText()).replace(/\n+/g, ' | ').slice(0, 600));
await go.click();

// Answer a different number of questions right in each section, so every section score is distinct.
const wanted = new Set([0,1,2,3,4,5,6,7,8,9,10,11, 30,31,32,33,34,35, 60,61,62, 90, 120,121,122,123,124,125,126,127,128]);
for (let i = 0; i <= 128; i += 1) {
  if (wanted.has(i)) await page.locator('button[role="radio"]').nth(set.questions[i].answer).click();
  if (i < 128) {
    await page.getByRole('button', { name: /^next/i }).first().click();
    await page.waitForTimeout(70);
  }
}

await page.getByRole('button', { name: /submit practice/i }).first().click();
const yes = page.getByRole('button', { name: /yes, submit answers/i });
await yes.waitFor({ timeout: 10000 });
await yes.click();

await page.locator('.learn-sections span').first().waitFor({ timeout: 20000 });
await page.waitForTimeout(800);
await page.locator('.learn-result').screenshot({ path: '/downloads/uptet-results-local.png' });

const pills = await page.locator('.learn-sections span').allInnerTexts();
console.log('section pills:', JSON.stringify(pills));
console.log('overall score element:', await page.locator('.learn-result strong').first().innerText());
console.log('result paragraph:', await page.locator('.learn-result p').first().innerText());
await browser.close();
