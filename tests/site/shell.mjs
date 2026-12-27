// The frame around the pages, in a real browser: node tests/site/shell.mjs
// Links to AWS, Windows high contrast, a tab that stays open for days, a new version of the
// site, and a start that is slow or fails. Needs Playwright, like browser.mjs.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { BASE, createSiteServer } from '../../scripts/serve.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const problems = [];

/** `hook(path, response)` returns true when it answered the request itself. */
async function visit(options, run) {
  const site = createSiteServer();
  const state = { hook: () => false };
  const server = createServer((request, response) => {
    if (!state.hook(new URL(request.url, 'http://x').pathname.slice(BASE.length), response)) site.emit('request', request, response);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const context = await browser.newContext({ viewport: { width: 380, height: 780 }, hasTouch: true, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => { if (/Content Security Policy/i.test(message.text())) problems.push(message.text()); });
  const home = `http://127.0.0.1:${server.address().port}${BASE}`;
  const go = async (hash, query = '') => { await page.goto('about:blank'); await page.goto(`${home}${query}${hash}`); await page.locator('main h1').waitFor(); };
  try { await run({ page, go, state, context, home }); } finally { await context.close(); server.closeAllConnections(); server.close(); }
}
const wake = (page) => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

const tests = {
  'every study page shows its AWS sources, by name and with the address': () => visit({}, async ({ page, go }) => {
    const check = async (where) => {
      const links = page.locator('main .source-links a:visible');
      assert.ok(await links.count() > 0, `${where}: no source`);
      for (const link of await links.all()) {
        assert.match(await link.innerText(), /^AWS/, where);
        assert.equal(await link.getAttribute('target'), '_blank');
        assert.ok((await link.boundingBox()).height >= 44, `${where}: small link`);
        assert.equal(await link.locator('xpath=following-sibling::span').innerText(), (await link.getAttribute('href')).replace('https://', ''));
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${where}: too wide`);
    };
    const open = () => page.locator('main .sources > summary:visible').first().click();
    await go('#/learn/1.1.1');
    await check('lesson');
    assert.ok(await page.evaluate(() => {
      const [text, more, exam] = ['.lesson', '.read-more', '.check'].map((name) => document.querySelector(name));
      return (text.compareDocumentPosition(more) & 4) && (more.compareDocumentPosition(exam) & 4);
    }), 'the sources come after the text and before the check');
    for (const hash of ['#/notes/1.1', '#/memory', '#/search?q=region', '#/services/S-ec2']) { await go(hash); await open(); await check(hash); }
    await go('#/search');
    await page.locator('.letter > summary').first().click();
    await open();
    await check('glossary');
    await go('#/memory');
    await page.getByRole('button', { name: /^Start/ }).click();
    await page.getByRole('button', { name: 'Show the answer' }).click();
    assert.ok(await page.locator('.clue-answer .sources').count(), 'clue word');
    await go('#/flashcards/1.1.1');
    await page.getByRole('button', { name: 'Start', exact: true }).click();
    assert.equal(await page.locator('.sources').count(), 0, 'no source before the answer');
    await page.getByRole('button', { name: 'Show answer' }).click();
    await open();
    await check('card');
  }),

  'high contrast: a chosen answer looks different from the others': () => visit({ forcedColors: 'active' }, async ({ page, go }) => {
    await go('#/settings');
    const colour = (value) => page.locator(`input[name=theme][value=${value}]`).evaluate((input) => getComputedStyle(input, '::before').backgroundColor);
    await page.locator('input[name=theme][value=dark]').check();
    assert.notEqual(await colour('dark'), await colour('light'));
  }),

  'Today is drawn again on a new day, and an open quiz is not': () => visit({}, async ({ page, go }) => {
    await page.clock.install({ time: new Date('2027-01-05T10:00:00') });
    await go('#/today');
    await page.evaluate(() => { document.querySelector('main h1').dataset.old = 'yes'; });
    await wake(page);
    assert.equal(await page.locator('main h1[data-old]').count(), 1);
    await page.clock.setSystemTime(new Date('2027-01-06T08:00:00'));
    await wake(page);
    await page.locator('main h1:not([data-old])').waitFor();
    await go('#/quiz');
    await page.evaluate(() => { document.querySelector('main h1').dataset.old = 'yes'; });
    await page.clock.setSystemTime(new Date('2027-01-07T08:00:00'));
    await wake(page);
    await page.waitForTimeout(300);
    assert.equal(await page.locator('main h1[data-old]').count(), 1);
  }),

  'a new version is announced, but not at the first visit': () => visit({}, async ({ page, go, state }) => {
    await go('#/today', '?sw=1');
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.waitForTimeout(300);
    assert.equal(await page.locator('#new-version').count(), 0);
    state.hook = (path, response) => {
      if (path !== 'sw.js') return false;
      import('node:fs').then(({ readFileSync }) => response.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-store' })
        .end(readFileSync(new URL('../../site/sw.js', import.meta.url), 'utf8').replaceAll('__BUILD_ID__', 'next')));
      return true;
    };
    await go('#/today', '?sw=1');
    await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update(); });
    await page.locator('#new-version').waitFor({ timeout: 20_000 });
    await page.getByRole('button', { name: 'Reload' }).click();
    await page.locator('main h1').waitFor();
    await page.waitForFunction(() => !document.querySelector('#new-version'));
    assert.deepEqual(await page.evaluate(() => caches.keys()), ['clfc02-next']);
  }),

  'a page that does not download says so, and Try again works': () => visit({}, async ({ page, go, state }) => {
    let fail = true;
    state.hook = (path, response) => { if (fail && path === 'js/pages/compare.js') { response.destroy(); return true; } return false; };
    await go('#/compare');
    assert.match(await page.locator('main').innerText(), /This page did not download/);
    fail = false;
    await page.getByRole('button', { name: 'Try again' }).click();
    await page.getByRole('heading', { level: 1, name: /Compar/ }).waitFor();
  }),

  'when the code cannot start, the page is not empty': () => visit({}, async ({ page, state, home }) => {
    state.hook = (path, response) => { if (path === 'js/core/app.js') { response.writeHead(404).end(); return true; } return false; };
    await page.goto(home);
    assert.equal(await page.locator('.slow-start').isVisible(), false);
    await page.locator('.slow-start').waitFor({ state: 'visible', timeout: 7000 });
    state.hook = () => false;
    await page.reload();
    await page.locator('main h1').waitFor();
    assert.equal(await page.locator('.slow-start').count(), 0);
  }),

  'the browser is asked to keep the progress, once there is some': () => visit({}, async ({ page, go, context }) => {
    await context.addInitScript(() => {
      window.asked = 0;
      if (!navigator.storage) return; // about:blank
      navigator.storage.persist = async () => { window.asked += 1; return true; };
      navigator.storage.persisted = async () => window.asked > 1;
    });
    await go('#/settings');
    assert.equal(await page.evaluate(() => window.asked), 0);
    await page.locator('input[name=theme][value=dark]').check();
    await page.locator('input[name=theme][value=light]').check();
    assert.equal(await page.evaluate(() => window.asked), 1);
    await page.getByRole('button', { name: 'Ask the browser to keep it' }).click();
    await page.getByText('This browser agreed not to delete').waitFor();
  }),

  'a damaged copy can be downloaded': () => visit({}, async ({ page, go }) => {
    await go('#/today');
    await page.evaluate(() => localStorage.setItem('clfc02.progress', '{oops'));
    await go('#/settings');
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download the damaged copy' }).click()]);
    assert.equal(file.suggestedFilename(), 'clf-c02-damaged-progress.txt');
  }),
};

const results = await Promise.all(Object.entries(tests).map(async ([name, run]) => {
  try { await run(); return `ok   ${name}`; } catch (error) { process.exitCode = 1; return `FAIL ${name}\n     ${error.message}`; }
}));
await browser.close();
if (problems.length) { process.exitCode = 1; results.push(`FAIL errors in the page: ${[...new Set(problems)].join(' | ')}`); }
console.log(results.join('\n'));
