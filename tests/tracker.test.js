import { test, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const KEY = 'wow_forever_tracker_v3';
const OLD_KEY = 'wow_forever_druid_tracker_v2';
const URL = 'http://tracker.test/';

// Tailwind and fonts come from other sites, so they are blocked to keep tests offline.
// The page is served as is, plus a .hidden rule because there is no Tailwind to provide it.
const read = (path) => readFileSync(new globalThis.URL(path, import.meta.url), 'utf8');
const html = read('../index.html')
  .replace('<script src="https://cdn.tailwindcss.com"></script>', '<script>window.tailwind = {};</script>')
  .replace('</head>', '<style>.hidden { display: none; }</style></head>');
const dataVersion = createHash('sha256').update(read('../data/wow-data.js')).digest('hex').slice(0, 10);
const FILES = {
  [URL]: { body: html, contentType: 'text/html' },
  [`${URL}data/wow-data.js?v=${dataVersion}`]: { body: read('../data/wow-data.js'), contentType: 'text/javascript' }
};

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
    FILES[route.request().url()] ? route.fulfill(FILES[route.request().url()]) : route.abort());
  await page.goto(URL);
});

afterEach(async () => {
  await page.close();
  assert.deepEqual(errors, [], 'the page logged errors');
});

const roster = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
const saved = async () => {
  const all = await roster();
  return all.characters.find((c) => c.id === all.activeId);
};
const store = async (key, value) => {
  await page.evaluate(([k, v]) => { localStorage.clear(); localStorage.setItem(k, v); }, [key, JSON.stringify(value)]);
  await page.reload();
};
const load = (character) => store(KEY, { activeId: 'c1', characters: [{ id: 'c1', class: 'druid', race: 'tauren', ...character }] });
const data = () => page.evaluate(() => window.WOW_DATA);
const setSelect = (id, value) => page.selectOption(`#character-${id}`, value);
const create = async ({ name = '', faction, cls, race }) => {
  await page.click('#btn-character-new');
  await page.fill('#character-name', name);
  await setSelect('faction', faction);
  await setSelect('class', cls);
  if (race) await setSelect('race', race);
  await page.click('#character-form [type="submit"]');
};
const setLevel = async (level) => {
  await page.fill('#level-input', String(level));
  await page.dispatchEvent('#level-input', 'change');
};
const dashboard = () => page.innerText('#dashboard-cards');

test('the page asks for the current data file', () => {
  assert.ok(html.includes(`data/wow-data.js?v=${dataVersion}`), `index.html should load data/wow-data.js?v=${dataVersion}`);
});

test('every tab opens', async () => {
  for (const tab of ['gold', 'questing', 'rotations', 'professions', 'talents', 'dashboard']) {
    await page.click(`#tab-${tab}`);
    assert.ok(await page.isVisible(`#view-${tab}`), `${tab} did not open`);
    assert.equal(await page.locator('[id^="view-"]:visible').count(), 1);
  }
});

test('class data is complete and every build is legal at every step', async () => {
  const { classes, races, routes } = await data();
  assert.equal(Object.keys(classes).length, 9);
  for (const [cls, { trees, builds, training, talentSpells, rotations }] of Object.entries(classes)) {
    const all = trees.flatMap((t) => t.talents.map((x) => ({ ...x, tree: t.id })));
    const find = (id) => all.find((x) => x.id === id);
    assert.equal(trees.length, 3, cls);
    assert.equal(new Set(all.map((x) => x.id)).size, all.length, `${cls}: duplicate talent id`);
    const spots = all.map((x) => `${x.tree} ${x.tier} ${x.col}`);
    assert.equal(new Set(spots).size, spots.length, `${cls}: two talents in one spot`);
    all.forEach((x) => assert.ok(x.col >= 1 && x.col <= 4, `${cls}: ${x.id} column`));
    all.forEach((x) => {
      assert.ok(x.name && x.desc && x.max > 0 && x.tier >= 0 && x.tier <= 6, `${cls}: ${x.id}`);
      assert.doesNotMatch(x.desc, /[{}]|undefined/, `${cls}: ${x.id}`);
      if (x.req) assert.equal(find(x.req)?.tree, x.tree, `${cls}: ${x.id} needs an unknown talent`);
    });
    Object.values(talentSpells).forEach((id) => assert.ok(find(id), `${cls}: ${id}`));
    Object.keys(training).forEach((level) => assert.ok(level >= 2 && level <= 60, `${cls}: trains at ${level}`));
    assert.ok(rotations.length >= 3, cls);
    assert.ok(builds.length >= 3, cls);
    assert.equal(new Set(builds.map((b) => b.id)).size, builds.length, `${cls}: duplicate build id`);
    for (const { name, steps } of builds) {
      const ranks = {};
      const spent = {};
      for (const [id, pts] of steps) {
        const talent = find(id);
        assert.ok(talent, `${cls} ${name}: unknown talent ${id}`);
        for (let i = 0; i < pts; i++) {
          assert.ok((spent[talent.tree] || 0) >= talent.tier * 5, `${cls} ${name}: ${id} taken before its tier opens`);
          if (talent.req) assert.equal(ranks[talent.req], find(talent.req).max, `${cls} ${name}: ${id} is missing ${talent.req}`);
          ranks[id] = (ranks[id] || 0) + 1;
          spent[talent.tree] = (spent[talent.tree] || 0) + 1;
        }
        assert.ok(ranks[id] <= talent.max, `${cls} ${name}: too many points in ${id}`);
      }
      assert.equal(Object.values(ranks).reduce((a, b) => a + b, 0), 51, `${cls} ${name} should spend 51 points`);
    }
    for (const faction of ['horde', 'alliance']) {
      assert.ok(Object.values(races).some((r) => r.faction === faction && r.classes.includes(cls)), `${cls} has no ${faction} race`);
    }
  }
  Object.values(races).forEach((race) => assert.equal(race.racials.length, 4, race.name));
  // Every level from 1 to 60 has somewhere to go
  for (const [faction, zones] of Object.entries(routes)) {
    const start = Object.values(races).find((r) => r.faction === faction).startZone;
    const ranges = zones.map((z) => (z.label || start.label).match(/Lv (\d+)–(\d+)/).slice(1).map(Number));
    for (let level = 1; level <= 60; level++) {
      assert.ok(ranges.some(([min, max]) => level >= min && level <= max), `${faction}: no zone at level ${level}`);
    }
  }
});

test('every class works for every race at every stage', async () => {
  const { classes, races } = await data();
  for (const [race, { faction, name, classes: allowed, startZone }] of Object.entries(races)) {
    for (const cls of allowed) {
      await create({ faction, cls, race });
      const state = await saved();
      assert.deepEqual([state.class, state.race], [cls, race]);
      assert.equal(await page.innerText('#character-title'), `${name} ${classes[cls].name}`);
      let text = await dashboard();
      assert.ok(text.includes(startZone.label), `${race} should start in ${startZone.label}`);
      for (const level of [10, 20, 35, 40, 60]) {
        await setLevel(level);
        text = await dashboard();
        assert.doesNotMatch(text, /undefined|NaN|null/, `${race} ${cls} ${level}`);
        assert.match(text, new RegExp(`${level - 9} points? to spend`));
      }
    }
  }
});

test('all builds of all classes apply and show their roadmap', async () => {
  const { classes } = await data();
  for (const [cls, { builds, trees }] of Object.entries(classes)) {
    await create({ faction: 'horde', cls });
    await setLevel(35);
    await page.click('#tab-talents');
    assert.equal(await page.locator('.talent-node').count(), trees.flatMap((t) => t.talents).length);
    for (const { id, steps } of builds) {
      await page.click(`[data-build="${id}"]`);
      assert.equal(await page.innerText('#talent-points-spent'), '26 / 26');
      assert.equal(await page.locator('#talent-roadmap-list > div').count(), steps.length);
      assert.equal(await page.locator('#talent-roadmap-list [aria-current="step"]').count(), 1);
    }
    await page.click('#tab-rotations');
    assert.match(await page.innerText('#rotations-title'), new RegExp(classes[cls].name));
    await page.click('#tab-dashboard');
  }
});

test('talent trees use the in-game grid and show requirements', async () => {
  await load({ level: 60, talents: { ferocity: 5 } });
  await page.click('#tab-talents');
  const box = (id) => page.locator(`[data-talent="${id}"]`).boundingBox();
  const [ferocity, furor, lotp, bite] = await Promise.all(['ferocity', 'furor', 'leader-of-the-pack', 'primal-bite'].map(box));
  assert.equal(ferocity.y, furor.y);
  assert.ok(ferocity.x < furor.x);
  assert.ok(bite.y > lotp.y);
  assert.ok(await page.locator('[data-line="primal-bite"]').count(), 'a line links Primal Bite to Leader of the Pack');
  const info = '[data-tree="feral"] [data-talent-info]';
  await page.hover('[data-talent="shifting-power"]');
  assert.match(await page.innerText(info), /Needs 30 points in Feral Combat and Predatory Discipline 1\/1/);

  await page.focus('[data-talent="furor"]');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  assert.equal((await saved()).talents.furor, 2, 'the keyboard can add points');
  await page.click('[data-minus-talent="furor"]');
  assert.equal((await saved()).talents.furor, 1);
});

test('on a touch screen the first tap reads and the second adds', async () => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const phone = await context.newPage();
  await phone.route('**/*', (route) => FILES[route.request().url()] ? route.fulfill(FILES[route.request().url()]) : route.abort());
  await phone.goto(URL);
  await phone.fill('#level-input', '20');
  await phone.tap('#tab-talents');
  const points = () => phone.innerText('#talent-points-spent');
  await phone.tap('[data-talent="ferocity"]');
  assert.equal(await points(), '0 / 11');
  assert.match(await phone.innerText('[data-tree="feral"]'), /Reduces the cost of Maul/);
  await phone.tap('[data-talent="ferocity"]');
  assert.equal(await points(), '1 / 11');
  await phone.tap('[data-talent="furor"]');
  assert.equal(await points(), '1 / 11');
  await context.close();
});

test('characters keep separate progress', async () => {
  await load({ name: 'Moo', level: 35, currentGold: 46 });
  await create({ name: '<b>Bolt</b>', faction: 'alliance', cls: 'mage', race: 'gnome' });
  assert.equal((await saved()).level, 1);
  assert.match(await dashboard(), /Dun Morogh/);
  assert.equal(await page.innerText('#faction-badge'), 'Alliance');
  await page.click('[data-dash="gold-5"]');
  await setLevel(20);
  assert.match(await dashboard(), /Teleport: Stormwind/);
  assert.doesNotMatch(await dashboard(), /Orgrimmar/);

  await page.selectOption('#character-select', 'c1');
  assert.deepEqual([(await saved()).name, (await saved()).currentGold], ['Moo', 46]);
  await page.reload();
  assert.equal(await page.inputValue('#character-select'), 'c1');

  await page.click('#btn-character-edit');
  await page.click('#btn-character-delete');
  assert.equal((await roster()).characters.length, 2, 'the first click only asks');
  await page.click('#btn-character-delete');
  const left = (await roster()).characters;
  assert.deepEqual(left.map((c) => [c.name, c.currentGold]), [['<b>Bolt</b>', 5]]);
  await page.click('#btn-character-edit');
  assert.ok(!(await page.isVisible('#btn-character-delete')), 'the last character cannot be deleted');
  await page.keyboard.press('Escape');
  assert.ok(!(await page.isVisible('#character-modal')));
});

test('editing keeps progress, and changing class clears talents', async () => {
  await load({ level: 35, currentGold: 12, talents: { ferocity: 5 }, trainedLevel: 34, questRoute: [{ id: 'desolace', checked: true }] });
  await page.click('#btn-character-edit');
  await setSelect('race', 'skyborne');
  await page.click('#character-form [type="submit"]');
  let state = await saved();
  assert.deepEqual([state.race, state.talents, state.trainedLevel], ['skyborne', { ferocity: 5 }, 34]);
  assert.ok(state.questRoute.find((z) => z.id === 'desolace').checked);

  await page.click('#btn-character-edit');
  assert.ok(!(await page.isVisible('#character-note')));
  await setSelect('class', 'warrior');
  assert.ok(await page.isVisible('#character-note'));
  await page.click('#character-form [type="submit"]');
  state = await saved();
  assert.deepEqual([state.class, state.talents, state.trainedLevel, state.level, state.currentGold], ['warrior', {}, 0, 35, 12]);
});

test('presets never overspend', async () => {
  for (const level of [1, 10, 35, 60]) {
    await setLevel(level);
    for (const build of ['solo', 'tank', 'alt']) {
      await page.click('#tab-talents');
      await page.click(`[data-build="${build}"]`);
      const points = Object.values((await saved()).talents).reduce((a, b) => a + b, 0);
      assert.equal(points, Math.max(0, level - 9));
    }
  }
});

test('a talent supporting a higher tier cannot be removed', async () => {
  await load({ level: 60, talents: { ferocity: 5, 'feral-swiftness': 2, 'feral-instinct': 3, 'savage-fury': 1 } });
  await page.click('#tab-talents');
  await page.click('[data-talent="ferocity"]', { button: 'right' });
  assert.equal((await saved())?.talents.ferocity, 5);
  await page.hover('[data-talent="savage-fury"]');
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

test('class quests follow race and class', async () => {
  await load({ level: 10 });
  assert.match(await dashboard(), /Heeding the Call, which leads to Thunder Bluff/);
  await load({ level: 10, race: 'skyborne' });
  assert.match(await dashboard(), /The Great Ursera Spirit/);
  assert.match(await dashboard(), /Wind Blessed/);
  await load({ level: 30, class: 'warrior', race: 'orc' });
  assert.match(await dashboard(), /The Affray/);
  await load({ level: 40, class: 'warlock', race: 'human' });
  assert.match(await dashboard(), /Your class gets its own mount/);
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
  const before = await roster();

  await page.click('#btn-reset-open');
  await page.click('#btn-reset-confirm');
  assert.equal((await saved()).level, 1);

  const file = { name: 'backup.json', mimeType: 'application/json', buffer };
  await page.setInputFiles('#restore-file', file);
  await page.waitForSelector('#restore-modal:not(.hidden)');
  assert.match(await page.innerText('#restore-summary'), /level 35 Tauren Druid, 46.5g/);
  assert.match(await page.innerText('#restore-detail'), /replaces every character/);
  await page.click('#btn-restore-cancel');
  assert.equal((await saved()).level, 1, 'cancel must not change anything');

  await page.setInputFiles('#restore-file', file);
  await page.waitForSelector('#restore-modal:not(.hidden)');
  await page.click('#btn-restore-confirm');
  assert.deepEqual(await roster(), before);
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
  const bad = { level: 999, currentGold: 'lots', talents: { ferocity: 99, fake: 5 }, build: 'constructor', race: 'toString', class: '__proto__', id: '"><img>',  questRoute: 'x',
    professions: { primary: [{ id: 'mining', skill: -5, maxCap: '"><img src=x onerror=alert(1)>', note: 7 }] }, extra: 1 };
  await page.setInputFiles('#restore-file', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'wow-forever-tracker', data: { activeId: 9, characters: [bad, null] } })) });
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

test('a save from the druid-only version becomes the first character', async () => {
  await store(OLD_KEY, { race: 'skyborne', level: 37, xpPercent: 12, currentGold: 41, targetGold: 90, build: 'tank', talents: { ferocity: 5 }, trainedLevel: 36,
    lastBackupAt: 1760000000000, lwSkill: 165, questRoute: [{ id: 'mulgore-durotar', checked: true }] });
  await page.click('[data-dash="gold-1"]');
  const state = await saved();
  assert.deepEqual([state.class, state.race, state.level, state.xpPercent, state.currentGold, state.targetGold, state.build, state.trainedLevel, state.lwSkill],
    ['druid', 'skyborne', 37, 12, 42, 90, 'tank', 36, 165]);
  assert.deepEqual(state.talents, { ferocity: 5 });
  assert.ok(state.questRoute[0].checked);
  assert.equal((await roster()).lastBackupAt, 1760000000000);
  assert.ok(await page.evaluate((k) => localStorage.getItem(k), OLD_KEY), 'the old save is kept');
});

test('a backup from the druid-only version is added next to existing characters', async () => {
  await load({ name: 'Moo', class: 'warrior', race: 'orc', level: 12 });
  const old = { app: 'wow-forever-tracker', version: 1, data: { race: 'tauren', level: 35, currentGold: 46, talents: { ferocity: 5 } } };
  await page.setInputFiles('#restore-file', { name: 'old.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(old)) });
  await page.waitForSelector('#restore-modal:not(.hidden)');
  assert.match(await page.innerText('#restore-detail'), /keeps the ones you have/);
  await page.click('#btn-restore-confirm');
  assert.deepEqual((await roster()).characters.map((c) => [c.class, c.level]), [['warrior', 12], ['druid', 35]]);
  assert.equal((await saved()).class, 'druid');
});

test('the leather panel only shows for leatherworkers', async () => {
  await page.click('#tab-professions');
  assert.ok(!(await page.isVisible('#lw-panel')));
  await page.click('[data-prof-active="leatherworking"]');
  assert.ok(await page.isVisible('#lw-panel'));
});
