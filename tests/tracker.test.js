import { test, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const KEY = 'wow_forever_druid_tracker_v2';
const URL = 'http://tracker.test/';

// Tailwind and fonts come from other sites, so they are blocked to keep tests offline.
// The page is served as is, plus a .hidden rule and a hook that exposes its data tables.
const HOOK = '      let state = loadState();\n';
const source = readFileSync(new globalThis.URL('../index.html', import.meta.url), 'utf8');
assert.ok(source.includes(HOOK), 'index.html no longer contains the line the tests hook into');
const html = source
  .replace('<script src="https://cdn.tailwindcss.com"></script>', '<script>window.tailwind = {};</script>')
  .replace('</head>', '<style>.hidden { display: none; }</style></head>')
  .replace(HOOK, `window.__data = { TALENT_TREES, BUILDS, LEVELING_ROADMAP, TANKING_ROADMAP, TRAINING };\n${HOOK}`);

let browser;
let page;
let errors;

before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

beforeEach(async () => {
  page = await browser.newPage();
  errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('Failed to load resource')) errors.push(msg.text());
  });
  await page.route('**/*', (route) =>
    route.request().url() === URL
      ? route.fulfill({ body: html, contentType: 'text/html' })
      : route.abort());
  await page.goto(URL);
});

afterEach(async () => {
  await page.close();
  assert.deepEqual(errors, [], 'the page logged errors');
});

const saved = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
const load = async (state) => {
  await page.evaluate(([k, s]) => localStorage.setItem(k, typeof s === 'string' ? s : JSON.stringify(s)), [KEY, state]);
  await page.reload();
};
const setLevel = async (level) => {
  await page.fill('#level-input', String(level));
  await page.dispatchEvent('#level-input', 'change');
};
const dashboard = () => page.innerText('#dashboard-cards');

test('every tab opens', async () => {
  for (const tab of ['gold', 'questing', 'rotations', 'professions', 'talents', 'dashboard']) {
    await page.click(`#tab-${tab}`);
    assert.ok(await page.isVisible(`#view-${tab}`), `${tab} did not open`);
    assert.equal(await page.locator('[id^="view-"]:visible').count(), 1);
  }
});

test('builds are legal at every step and roadmaps cover levels 10 to 60', async () => {
  const { TALENT_TREES, BUILDS, LEVELING_ROADMAP, TANKING_ROADMAP } = await page.evaluate(() => window.__data);
  for (const { name, preset } of Object.values(BUILDS)) {
    const ranks = {};
    const spent = {};
    let total = 0;
    for (const [id, pts] of Object.entries(preset)) {
      const tree = TALENT_TREES.find((t) => t.talents.some((x) => x.id === id));
      assert.ok(tree, `${name}: unknown talent ${id}`);
      const talent = tree.talents.find((x) => x.id === id);
      for (let i = 0; i < pts; i++) {
        assert.ok((spent[tree.id] || 0) >= talent.tier * 5, `${name}: ${id} taken before its tier opens`);
        if (talent.requires) assert.ok((ranks[talent.requires.id] || 0) >= talent.requires.rank, `${name}: ${id} is missing ${talent.requires.id}`);
        ranks[id] = (ranks[id] || 0) + 1;
        spent[tree.id] = (spent[tree.id] || 0) + 1;
        total++;
      }
      assert.ok(ranks[id] <= talent.max, `${name}: too many points in ${id}`);
    }
    assert.equal(total, 51, `${name} should spend 51 points`);
  }
  for (const roadmap of [LEVELING_ROADMAP, TANKING_ROADMAP]) {
    let level = 10;
    for (const step of roadmap) {
      const [from, to = from] = step.range.match(/\d+/g).map(Number);
      assert.equal(from, level, `gap before ${step.range}`);
      level = to + 1;
    }
    assert.equal(level, 61);
  }
});

test('presets never overspend', async () => {
  for (const level of [1, 10, 35, 60]) {
    await setLevel(level);
    for (const build of ['solo', 'tank', 'alt']) {
      await page.click('#tab-talents');
      await page.click(`#btn-preset-${build}`);
      const points = Object.values((await saved()).talents).reduce((a, b) => a + b, 0);
      assert.equal(points, Math.max(0, level - 9));
    }
  }
});

test('a talent supporting a higher tier cannot be removed', async () => {
  await load({ level: 60, talents: { ferocity: 5, 'feral-swiftness': 2, 'feral-instinct': 3, 'savage-fury': 1 } });
  await page.click('#tab-talents');
  await page.click('[data-minus-talent="ferocity"]');
  assert.equal((await saved())?.talents.ferocity, 5);
  await page.click('[data-minus-talent="savage-fury"]');
  assert.equal((await saved()).talents['savage-fury'], undefined);
});

test('dashboard advice follows the level', async () => {
  await load({ level: 35 });
  let text = await dashboard();
  assert.match(text, /26 points to spend: Ferocity \(1\/5\)/);
  assert.match(text, /Desolace \(Lv 33–38\)/);
  assert.match(text, /Also fits your level: Stranglethorn Vale \(Lv 30–35\)/);
  assert.match(text, /Next at level 36/);
  assert.match(text, /Frenzied Regeneration/);
  assert.doesNotMatch(text, /Lacerate/, 'talent-only ranks should be hidden until the talent is learned');

  await page.click('[data-dash="spend-talent"]');
  assert.deepEqual((await saved()).talents, { ferocity: 1 });
  await page.click('[data-dash="finish-zone"]');
  assert.match(await dashboard(), /Stranglethorn Vale \(Lv 30–35\)/);
  await page.click('[data-dash="trained"]');
  assert.match(await dashboard(), /You are up to date/);
  await setLevel(38);
  assert.match(await dashboard(), /Level 36[\s\S]*Level 38/);
  await page.click('[data-dash="gold-5"]');
  assert.equal((await saved()).currentGold, 5);
});

test('race changes the start zone, class quests and racials', async () => {
  await setLevel(10);
  let text = await dashboard();
  assert.match(text, /Mulgore \/ Durotar \(Lv 1–12\)/);
  assert.match(text, /War Stomp/);

  await page.selectOption('#race-select', 'skyborne');
  text = await dashboard();
  assert.match(text, /Zephras Isle \(Lv 1–12\)/);
  assert.match(text, /The Great Ursera Spirit/);
  assert.match(text, /Wind Blessed/);
  assert.doesNotMatch(text, /War Stomp|Mulgore \/ Durotar/);
  await page.click('#tab-questing');
  assert.match(await page.innerText('#quest-route-list'), /Zephras Isle/);

  await page.reload();
  assert.equal(await page.inputValue('#race-select'), 'skyborne');
  assert.match(await dashboard(), /Zephras Isle/);

  await page.click('#btn-reset-open');
  await page.click('#btn-reset-confirm');
  assert.equal(await page.inputValue('#race-select'), 'tauren');
  assert.match(await dashboard(), /Mulgore \/ Durotar/);
});

test('route and roadmap mark the current step', async () => {
  await setLevel(35);
  await page.click('#tab-questing');
  assert.equal(await page.locator('#quest-route-list >> text="Your level"').count(), 2);
  await page.click('#tab-talents');
  assert.match(await page.innerText('#talent-roadmap-list [aria-current="step"]'), /Predatory Strikes/);
});

test('every level from 1 to 60 renders', async () => {
  for (let level = 1; level <= 60; level++) {
    await setLevel(level);
    assert.doesNotMatch(await dashboard(), /undefined|NaN|null/);
  }
});

test('backup and restore round trip', async () => {
  await load({ race: 'tauren', level: 35, currentGold: 46.5, build: 'tank', talents: { ferocity: 5 }, questRoute: [{ id: 'desolace', checked: true }],
    professions: { primary: [{ id: 'skinning', active: true, skill: 180, maxCap: 225, note: '<b>Kodos</b>' }], secondary: [] } });
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#btn-backup')]);
  assert.match(download.suggestedFilename(), /^wow-forever-backup-\d{4}-\d\d-\d\d\.json$/);
  const buffer = readFileSync(await download.path());
  const before = await saved();

  await page.click('#btn-reset-open');
  await page.click('#btn-reset-confirm');
  assert.equal((await saved()).level, 1);

  const file = { name: 'backup.json', mimeType: 'application/json', buffer };
  await page.setInputFiles('#restore-file', file);
  await page.waitForSelector('#restore-modal:not(.hidden)');
  assert.match(await page.innerText('#restore-summary'), /Tauren, level 35, 46.5g/);
  await page.click('#btn-restore-cancel');
  assert.equal((await saved()).level, 1, 'cancel must not change anything');

  await page.setInputFiles('#restore-file', file);
  await page.waitForSelector('#restore-modal:not(.hidden)');
  await page.click('#btn-restore-confirm');
  assert.deepEqual(await saved(), before);
  await page.reload();
  assert.match(await dashboard(), /Skinning/);
});

test('bad backup files are refused or cleaned up', async () => {
  await load({ level: 20 });
  for (const text of ['not json', '{}', 'null', '{"app":"other","data":{}}']) {
    await page.setInputFiles('#restore-file', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(text) });
    await page.waitForFunction(() => document.getElementById('toast-msg').textContent.includes("isn't a tracker backup"));
    assert.ok(!(await page.isVisible('#restore-modal')));
    await page.evaluate(() => { document.getElementById('toast-msg').textContent = ''; });
  }
  const data = { level: 999, currentGold: 'lots', talents: { ferocity: 99, fake: 5 }, build: 'constructor', race: 'toString', questRoute: 'x',
    professions: { primary: [{ id: 'mining', skill: -5, maxCap: '"><img src=x onerror=alert(1)>', note: 7 }] }, extra: 1 };
  await page.setInputFiles('#restore-file', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'wow-forever-tracker', data })) });
  await page.waitForSelector('#restore-modal:not(.hidden)');
  await page.click('#btn-restore-confirm');
  const state = await saved();
  assert.equal(state.level, 60);
  assert.equal(state.currentGold, 0);
  assert.deepEqual(state.talents, { ferocity: 5 });
  assert.equal(state.build, 'solo');
  assert.equal(state.race, 'tauren');
  assert.equal(state.professions.primary.find((p) => p.id === 'mining').maxCap, 75);
  assert.equal(state.extra, undefined);
});

test('progress saved by the previous version still loads', async () => {
  await load({ level: 37, xpPercent: 12, currentGold: 41, targetGold: 90, talents: { ferocity: 5 }, goldLog: [{ id: 'a', amount: 3 }], lwSkill: 165 });
  await page.click('[data-dash="gold-1"]');
  const state = await saved();
  assert.equal(state.level, 37);
  assert.equal(state.currentGold, 42);
  assert.equal(state.targetGold, 90);
  assert.equal(state.lwSkill, 165);
  assert.deepEqual(state.talents, { ferocity: 5 });
  assert.equal(state.goldLog, undefined);
});
