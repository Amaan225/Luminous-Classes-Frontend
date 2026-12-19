import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SITE, routeMetadata } from '../src/routeMetadata.js';

for (const [path, meta] of Object.entries(routeMetadata)) {
  const html = await readFile(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, 'utf8');
  assert.ok(html.includes(`<title>${meta.title}</title>`), `${path}: initial title`);
  assert.ok(html.includes(`content="${meta.description}"`), `${path}: initial description`);
  assert.ok(html.includes(`href="${SITE}${path}"`), `${path}: initial canonical`);
  assert.match(html, /<h1[\s>]/, `${path}: initial page content`);
  assert.ok(!html.includes('<div id="root"></div>'), `${path}: root is not empty`);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${path}: one canonical`);
  assert.ok(!html.includes('content="noindex"'), `${path}: public page is indexable`);
}
const admin = await readFile('dist/admin/index.html', 'utf8');
assert.ok(admin.includes('content="noindex"'));
assert.ok(admin.includes('<div id="root"></div>'));
assert.ok(!admin.includes('rel="canonical"'));
const notFound = await readFile('dist/404.html', 'utf8');
assert.ok(notFound.includes('noindex'));
assert.ok((await readFile('dist/robots.txt', 'utf8')).includes('/sitemap.xml'));
assert.ok((await readFile('dist/sitemap.xml', 'utf8')).includes('<urlset'));
console.log('Initial HTML checks passed for all public pages, admin and crawl files.');

const ownerTest=await readFile('dist/tutor-test/index.html','utf8');
assert.ok(ownerTest.includes('noindex,nofollow'));
assert.ok(!ownerTest.includes('googletagmanager'));
assert.ok(!ownerTest.includes('window.dataLayer'));
assert.ok(!ownerTest.includes('checkout.razorpay'));
assert.ok(!ownerTest.includes('rel="canonical"'));
const homeHtml=await readFile('dist/index.html','utf8');
const parentHtml=await readFile('dist/parent/index.html','utf8');
assert.match(homeHtml,/<h1[^>]*>\s*Find a home tutor in Lucknow\s*<\/h1>/);
for(const copy of ['100% Verified','Aadhar-verified','Every tutor on our platform is experienced and verified','Zero Commissions'])assert.ok(!homeHtml.includes(copy),`removed unsupported home claim: ${copy}`);
assert.ok(parentHtml.includes('Our team reviews it before sharing it with tutors.'));
assert.ok(!parentHtml.includes('We manually verify the ID of every tutor before they can view'));
assert.match(parentHtml,/<input(?=[^>]*name="salary")(?=[^>]*min="0")[^>]*>/);
const legacy=await readFile('dist/tutor-legacy/index.html','utf8');assert.ok(legacy.includes('noindex'));assert.ok(!legacy.includes('rel="canonical"'));
console.log('Truthful Lucknow copy, preserved budget input and legacy noindex checks passed.');

const learnHtml=await readFile('dist/learn/index.html','utf8');assert.ok(learnHtml.includes('Tell us what you are learning')||learnHtml.includes('the smarter way to learn'));assert.ok(homeHtml.includes('href="/learn"'));assert.ok((await readFile('dist/sitemap.xml','utf8')).includes('https://www.tutor49.in/learn'));
// The hub must serve the exam index itself, not a sign-in splash. A catalog-backed build is the only shape that
// ships, so assert on it: the exam names and the subject list have to be in dist/learn/index.html before any
// JavaScript runs. A build with no catalog source at all (plain local build) skips with a note.
{
  const blob = learnHtml.match(/id="learn-seo-data">([\s\S]*?)<\/script>/);
  const routes = blob ? (JSON.parse(blob[1].replace(/\\u003c/g, '<')).routes || []) : [];
  if (routes.length === 0) {
    console.log('Prerender index check skipped: this build had no catalog source, so there are no /learn routes to assert.');
  } else {
    const text = learnHtml.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
    const words = text.split(/\s+/).filter(Boolean).length;
    assert.ok(learnHtml.includes('SSC CGL'), 'prerendered /learn is missing the exam index (SSC CGL not in the served HTML): the hub is shipping the sign-in splash instead of the list of exams');
    assert.ok(learnHtml.includes('UPTET'), 'prerendered /learn is missing an exam name (UPTET)');
    assert.ok(/\d+ tests/.test(learnHtml), 'prerendered /learn is missing the per-exam item counts');
    assert.ok(words >= 150, `prerendered /learn has only ${words} words, expected at least 150: the index did not render into the served HTML`);
    const practicePath = 'dist/learn/ssc-chsl/quantitative-aptitude/index.html';
    try {
      const practice = await readFile(practicePath, 'utf8');
      const ptext = practice.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
      const pwords = ptext.split(/\s+/).filter(Boolean).length;
      assert.ok(pwords >= 400, `prerendered practice page has only ${pwords} words, expected at least 400`);
      assert.ok(practice.includes('SSC CHSL'), 'prerendered practice page is missing its exam name');
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }
    console.log(`Prerender index checks passed: /learn serves ${routes.length} routes, ${words} words.`);
  }
}

// Public sample: a practice page whose set carries a public sample must print the first ten questions with the answers
// marked in the served HTML, before the "what this section is in the real paper" block, and not inside a <details>.
{
  const hubHtml = await readFile('dist/learn/index.html', 'utf8');
  const hubBlob = hubHtml.match(/id="learn-seo-data">([\s\S]*?)<\/script>/);
  const hubRoutes = hubBlob ? JSON.parse(hubBlob[1].replace(/\\u003c/g, '<')).routes || [] : [];
  let samplePages = 0;
  for (const r of hubRoutes) {
    const withSample = (r.items || []).filter((i) => i.type === 'quiz' && i.sampleCount > 0);
    if (!withSample.length) continue;
    const html = await readFile(`dist${r.path}/index.html`, 'utf8');
    const first = withSample[0];
    const shown = Math.min(10, first.sampleCount);
    const total = first.questions || shown;
    assert.ok(html.includes(`Sample questions from this set, ${shown} of ${total}`), `${r.path}: the sample heading is missing from the served HTML`);
    const marked = (html.match(/learn-sample-mark/g) || []).length;
    assert.equal(marked, shown, `${r.path}: expected ${shown} marked answers in the sample, found ${marked}`);
    assert.ok(html.includes('Start the full set'), `${r.path}: the sample is missing its start button`);
    const paper = html.indexOf('What this section is in the real');
    if (paper >= 0) assert.ok(html.indexOf('Sample questions from this set') < paper, `${r.path}: the sample must sit before the real-paper block`);
    assert.ok(!/<details[\s\S]{0,400}learn-sample/.test(html), `${r.path}: the sample must not be collapsed inside a <details>`);
    samplePages++;
  }
  const anySample = hubRoutes.some((r) => (r.items || []).some((i) => i.sampleCount > 0));
  if (anySample) assert.ok(samplePages > 0, 'the catalog carries public samples but no practice page printed one: the sample section is not rendering');
  console.log(`Public sample checks passed on ${samplePages} practice page(s).`);
}

// Pattern pages: every one carries its own heading, a real table, the official source link and at least two links
// into the practice sets, so the spine runs pattern page <-> hub <-> sets.
{
  const { EXAM_PATTERNS } = await import('../src/exam-patterns.js');
  for (const paper of EXAM_PATTERNS) {
    const html = await readFile(`dist/${paper.slug}/index.html`, 'utf8');
    assert.ok(html.includes('<h1'), `${paper.slug}: heading`);
    assert.ok((html.match(/<tr/g) || []).length >= 3, `${paper.slug}: pattern table rows`);
    assert.ok(html.includes(`href="${paper.source[0]}"`), `${paper.slug}: official source link`);
    const learnLinks = new Set([...html.matchAll(/href="(\/learn[^"]*)"/g)].map((m) => m[1]));
    assert.ok(learnLinks.size >= 2, `${paper.slug}: needs at least two links into the practice sets, found ${learnLinks.size}`);
    assert.ok(html.includes('What each section covers') || paper.exam === 'SSC MTS', `${paper.slug}: section coverage block`);
  }
  console.log(`Pattern page checks passed on ${EXAM_PATTERNS.length} pages.`);
}

// Note pages: each public note page carries its heading, both tables, and the way into the timed set and the hub.
{
  const { NOTE_PAGES } = await import('../src/notes-pages.js');
  for (const note of NOTE_PAGES) {
    const html = await readFile(`dist/notes/${note.slug}/index.html`, 'utf8');
    assert.ok(html.includes('<h1'), `${note.slug}: heading`);
    assert.ok((html.match(/<table/g) || []).length >= 2, `${note.slug}: summary and rules tables`);
    assert.ok(html.includes(`href="${note.setPath}"`), `${note.slug}: link to the timed set`);
    assert.ok(html.includes(`href="${note.hubPath}"`), `${note.slug}: link up to the exam hub`);
    assert.ok(html.includes(note.rules[0][0].replace(/&/g, '&amp;')), `${note.slug}: first rule is in the HTML`);
  }
  console.log(`Note page checks passed on ${NOTE_PAGES.length} pages.`);
}

// Share previews + structured data: one set per public page, canonical-matching og:url, honest Organization only on home.
for (const [path, meta] of Object.entries(routeMetadata)) {
  const html = await readFile(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, 'utf8');
  assert.equal((html.match(/property="og:title"/g) || []).length, 1, `${path}: one og:title`);
  assert.ok(html.includes(`property="og:url" content="${SITE}${path}"`), `${path}: og:url matches canonical`);
  assert.ok(html.includes('name="twitter:card"'), `${path}: twitter card`);
  const ldCount = (html.match(/application\/ld\+json/g) || []).length;
  assert.equal(ldCount, 1, `${path}: exactly one JSON-LD block`);
  if (path === '/') assert.ok(html.includes('"@type":"Organization"'), 'home: Organization graph');
  else assert.ok(html.includes('"@type":"BreadcrumbList"'), `${path}: BreadcrumbList`);
}
const ld = JSON.parse((await readFile('dist/index.html', 'utf8')).match(/application\/ld\+json">([^<]*)</)[1]);
assert.ok(ld['@graph'].some((x) => x['@type'] === 'Organization' && !x.address && !x.aggregateRating && !x.telephone), 'Organization has no invented address, rating or phone');
console.log('Share-preview tags and honest Organization JSON-LD checks passed.');
