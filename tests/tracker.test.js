import { test, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

const questFiles = readdirSync(new globalThis.URL('../data/quests', import.meta.url)).filter((f) => f.endsWith('.json')).sort();
const questHash = createHash('sha256');
questFiles.forEach((f) => questHash.update(read(`../data/quests/${f}`)));
const questVersion = questHash.digest('hex').slice(0, 10);
questFiles.forEach((f) => { FILES[`${URL}data/quests/${f}?v=${questVersion}`] = { body: read(`../data/quests/${f}`), contentType: 'application/json' }; });

let browser;
let page;
let errors;

before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

const openPage = async (context) => {
  page = await context.newPage();
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('Failed to load resource')) errors.push(msg.text());
  });
  await page.route('**/*', (route) =>
    FILES[route.request().url()] ? route.fulfill(FILES[route.request().url()]) : route.abort());
  await page.goto(URL);
};

beforeEach(async () => {
  errors = [];
  await openPage(browser);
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
  await phone.tap('#btn-header-tools');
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
  assert.match(await dashboard(), /Your class mount quest at level 40 gives you the mount and the riding skill/);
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
  assert.deepEqual([state.class, state.race, state.level, state.xpPercent, state.currentGold, state.extraGold, state.build, state.trainedLevel, state.lwSkill],
    ['druid', 'skyborne', 37, 12, 42, 0, 'tank', 36, 165]);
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

// Made-up addon save files, in the layout the game writes
const worn = (level) => `["equipped"] = { { ["itemLink"] = "|cnIQ1:|Hitem:35::::::::${level}:1484:::::::::|h[Bent \\"Old\\" Staff]|h|r", }, {}, nil, }, -- [1]`;
const syndicatorChar = (name, cls, race, faction, copper, level) => `["${name}-PvE"] = {
  ["details"] = { ["character"] = "${name}", ["className"] = "${cls}", ["race"] = "${race}", ["faction"] = "${faction}", },
  ["money"] = ${copper}, ${worn(level)}
},`;
const SYNDICATOR = `\nSYNDICATOR_CONFIG = nil\nSYNDICATOR_DATA = {\n["Characters"] = {
${syndicatorChar('Moo Testhoof', 'DRUID', 'Tauren', 'Horde', 212784, 40)}
${syndicatorChar('Grim Testbone', 'PALADIN', 'Scourge', 'Horde', 22494, 16)}
${syndicatorChar('Fern Testleaf', 'HUNTER', 'NightElf', 'Alliance', 11576, 14)}
${syndicatorChar('Gale Testwind', 'WARRIOR', 'Skyborne', 'Alliance', 0, 8)}
},\n}\n`;
const MASTERCRAFT = `MastercraftDB = { ["chars"] = { ["Player-1"] = {
  ["name"] = "Moo", ["surname"] = "Testhoof", ["classFile"] = "DRUID", ["race"] = "Tauren", ["faction"] = "Horde",
  ["level"] = 40, ["xp"] = 25, ["xpMax"] = 100, ["rested"] = 40, ["money"] = 212784,
  ["rep"] = { ["f"] = { { ["id"] = 67, ["h"] = 1, }, { ["id"] = 81, ["s"] = 6, ["n"] = "Thunder Bluff", }, }, },
  ["professions"] = { { ["name"] = "Leatherworking", ["skill"] = 208, ["max"] = 300, }, { ["name"] = "First Aid", ["skill"] = 48, ["max"] = 75, }, },
}, }, ["__proto__"] = { ["polluted"] = true, }, }`;
const CRAFTING = `CraftingAndFarmingForeverDB = { ["chars"] = {
  ["Player-1"] = { ["name"] = "Moo Testhoof", ["skill"] = { [165] = { ["level"] = 175, ["max"] = 225, }, [393] = { ["level"] = 272, ["max"] = 300, }, }, },
  ["Player-2"] = { ["name"] = "Grim Testbone", ["skill"] = { [186] = { ["level"] = 66, ["max"] = 150, }, }, },
}, }`;
const lua = (name, text) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(text) });
const QUESTIE = `QuestieConfig = { ["char"] = { ["Moo Testhoof"] = { ["complete"] = { [784] = true, [787] = true, [788] = false, }, }, }, }`;
const GAME_FILES = [lua('Syndicator.lua', SYNDICATOR), lua('Mastercraft.lua', MASTERCRAFT), lua('CraftingAndFarmingForever.lua', CRAFTING), lua('Auctionator.lua', 'not read')];
const pick = async (files) => {
  await page.click('#btn-import');
  await page.setInputFiles('#import-file', files);
};
const learned = (c) => Object.fromEntries([...c.professions.primary, ...c.professions.secondary].filter((p) => p.active).map((p) => [p.id, [p.skill, p.maxCap]]));

test('importing from the game updates and adds characters', async () => {
  await load({ name: 'Moo', level: 39, currentGold: 46, targetGold: 130, trainedLevel: 38, talents: { ferocity: 5 }, questRoute: [{ id: 'mulgore-durotar', checked: true }],
    professions: { primary: [{ id: 'skinning', active: true, skill: 200, maxCap: 225, note: 'keep' }], secondary: [{ id: 'campcraft', active: true, skill: 5, maxCap: 75 }] } });
  await pick(GAME_FILES);
  await page.waitForSelector('#import-review:not(.hidden)');
  assert.match(await page.innerText('#import-when'), /Found 4 characters/);
  assert.match(await page.innerText('#import-changes-0'), /Level 39 → 40 • Gold 46 → 21.28 • 10% off riding • Leatherworking 208 • Skinning no longer known • First Aid 48/);
  assert.equal((await saved()).level, 39, 'nothing changes before confirming');
  await page.click('#btn-import-confirm');

  const all = (await roster()).characters;
  assert.deepEqual(all.map((c) => [c.name, c.class, c.race, c.level, c.currentGold, c.xpPercent]), [
    ['Moo Testhoof', 'druid', 'tauren', 40, 21.28, 25],
    ['Grim Testbone', 'paladin', 'undead', 16, 2.25, 0],
    ['Fern Testleaf', 'hunter', 'night-elf', 14, 1.16, 0],
    ['Gale Testwind', 'warrior', 'skyborne-alliance', 8, 0, 0]
  ]);
  const [moo, grim] = all;
  assert.deepEqual([moo.rested, moo.honored, grim.rested, grim.honored], [40, true, null, false]);
  assert.deepEqual(learned(moo), { leatherworking: [208, 300], 'first-aid': [48, 75], campcraft: [5, 75] });
  assert.equal(moo.lwSkill, 208);
  assert.deepEqual([moo.id, moo.extraGold, moo.trainedLevel, moo.talents, moo.questRoute[0].checked], ['c1', 30, 38, { ferocity: 5 }, true]);
  assert.equal(moo.professions.primary.find((p) => p.id === 'skinning').note, 'keep');
  assert.deepEqual(learned(grim), { mining: [66, 150] });

  await pick(GAME_FILES);
  await page.waitForSelector('#import-review:not(.hidden)');
  for (const i of [0, 1, 2, 3]) assert.equal(await page.innerText(`#import-changes-${i}`), 'No changes');
  await page.click('#btn-import-confirm');
  assert.equal((await roster()).characters.length, 4, 'importing again adds nobody twice');
});

test('import choices can be changed before confirming', async () => {
  await load({ name: 'Other', level: 20 });
  await pick(GAME_FILES);
  await page.waitForSelector('#import-review:not(.hidden)');
  assert.equal(await page.inputValue('[data-import-target="0"]'), '', 'a different name is added as new');
  await page.selectOption('[data-import-target="0"]', 'c1');
  for (const i of [1, 2, 3]) await page.uncheck(`[data-import-use="${i}"]`);
  await page.click('#btn-import-confirm');
  assert.deepEqual((await roster()).characters.map((c) => [c.id, c.name, c.level]), [['c1', 'Moo Testhoof', 40]]);
});

test('an import never puts two characters into one', async () => {
  await load({ name: 'Moo Testhoof', level: 39 });
  const twin = SYNDICATOR.replace('["Characters"] = {', `["Characters"] = {\n${syndicatorChar('Second Testhoof', 'DRUID', 'Tauren', 'Horde', 1, 5)}`);
  await pick([lua('Syndicator.lua', twin)]);
  await page.waitForSelector('#import-review:not(.hidden)');
  await page.selectOption('[data-import-target="4"]', 'c1');
  await page.click('#btn-import-confirm');
  assert.match(await page.innerText('#import-error'), /Two characters would update Moo Testhoof/);
  assert.equal((await saved()).level, 39);
});

test('wrong or damaged game files are refused', async () => {
  await load({ level: 12 });
  await pick([lua('Questie.lua', 'QuestieConfig = {}')]);
  await page.waitForSelector('#import-error:not(.hidden)');
  assert.match(await page.innerText('#import-error'), /No characters found/);
  await page.setInputFiles('#import-file', [lua('Syndicator.lua', SYNDICATOR.slice(0, 400))]);
  await page.waitForFunction(() => /Could not read Syndicator.lua/.test(document.getElementById('import-error').textContent));
  await page.setInputFiles('#import-file', [lua('Syndicator.lua', 'SYNDICATOR_DATA = alert(1)')]);
  await page.waitForFunction(() => /Could not read Syndicator.lua/.test(document.getElementById('import-error').textContent));
  assert.equal((await saved()).level, 12);
});

test('the mount fund uses riding prices, discounts and gold on other characters', async () => {
  await store(KEY, { activeId: 'c1', characters: [
    { id: 'c1', name: 'Moo', class: 'druid', race: 'tauren', level: 40, currentGold: 21.28 },
    { id: 'c2', name: 'Orky', class: 'warrior', race: 'orc', level: 9, currentGold: 8.72 },
    { id: 'c3', name: 'Elfy', class: 'hunter', race: 'night-elf', level: 14, currentGold: 500 }
  ] });
  await page.click('#tab-gold');
  const fund = async () => [await page.innerText('#target-gold'), await page.innerText('#stat-gold-saved'), await page.innerText('#stat-gold-remaining')];
  assert.deepEqual(await fund(), ['100g', '30g', '70g'], 'Alliance gold is not counted for the Horde');
  await page.check('#riding-honored');
  assert.deepEqual(await fund(), ['90g', '30g', '60g']);
  await page.uncheck('#share-gold');
  assert.deepEqual(await fund(), ['90g', '21.28g', '68.72g']);
  await page.fill('#extra-gold', '10');
  await page.dispatchEvent('#extra-gold', 'change');
  assert.deepEqual(await fund(), ['100g', '21.28g', '78.72g']);
  await page.reload();
  assert.equal((await roster()).shareGold, false);

  await page.click('#tab-dashboard');
  await page.click('[data-dash="learned-riding"]');
  assert.equal((await saved()).ridingRank, 1);
  assert.match(await dashboard(), /20 levels until Journeyman Riding/);
  await page.click('#tab-gold');
  assert.equal(await page.innerText('#target-gold'), '910g');
  await page.selectOption('#riding-rank', '2');
  assert.equal(await page.innerText('#target-gold'), '10g');
});

test('riding is free for paladins and warlocks and always cheaper for Skyborne', async () => {
  await load({ class: 'warlock', race: 'orc', level: 27 });
  await page.click('#tab-gold');
  assert.equal(await page.innerText('#target-gold'), '0g');
  assert.match(await page.innerText('#riding-where'), /class mount quest/);
  await load({ class: 'shaman', race: 'skyborne', level: 12 });
  await page.click('#tab-gold');
  assert.equal(await page.innerText('#target-gold'), '90g');
  assert.ok(await page.isDisabled('#riding-honored'));
});

test('the All Characters page totals, sorts and opens characters', async () => {
  await store(KEY, { activeId: 'c1', characters: [
    { id: 'c1', name: 'Moo', class: 'druid', race: 'tauren', level: 40, currentGold: 21.28, rested: 7, lwSkill: 208,
      professions: { primary: [{ id: 'leatherworking', active: true, skill: 208, maxCap: 300 }] } },
    { id: 'c2', name: 'Orky <b>', class: 'warrior', race: 'orc', level: 9, currentGold: 30,
      professions: { primary: [{ id: 'leatherworking', active: true, skill: 20, maxCap: 75 }] } },
    { id: 'c3', name: 'Elfy', class: 'hunter', race: 'night-elf', level: 14, currentGold: 5 }
  ] });
  await page.click('#tab-characters');
  const names = () => page.locator('[data-open-character]').allInnerTexts();
  const text = await page.innerText('#view-characters');
  assert.match(text, /All gold\s+56.28g\s+Horde gold\s+51.28g\s+Alliance gold\s+5g/);
  assert.match(text, /Leatherworking\s+Moo 208\s+Orky <b> 20/);
  assert.match(text, /Nobody has: Alchemy/);
  assert.deepEqual(await names(), ['Moo', 'Elfy', 'Orky <b>']);
  await page.selectOption('#roster-sort', 'gold');
  assert.deepEqual(await names(), ['Orky <b>', 'Moo', 'Elfy']);
  await page.click('[data-open-character="c3"]');
  assert.equal((await saved()).name, 'Elfy');
  assert.ok(await page.isVisible('#dashboard-cards'));
});

test('removed or unticked characters stay out of later imports', async () => {
  await load({ name: 'Moo Testhoof', level: 39 });
  await pick(GAME_FILES);
  await page.waitForSelector('#import-review:not(.hidden)');
  await page.uncheck('[data-import-use="3"]');
  await page.click('#btn-import-confirm');
  const names = async () => (await roster()).characters.map((c) => c.name);
  assert.deepEqual(await names(), ['Moo Testhoof', 'Grim Testbone', 'Fern Testleaf']);

  await page.click('#tab-characters');
  const fern = (await roster()).characters[2].id;
  await page.click(`[data-remove-character="${fern}"]`);
  assert.equal((await names()).length, 3, 'the first click only asks');
  await page.click(`[data-remove-character="${fern}"]`);
  assert.deepEqual(await names(), ['Moo Testhoof', 'Grim Testbone']);

  await page.reload();
  await pick(GAME_FILES);
  await page.waitForSelector('#import-review:not(.hidden)');
  assert.deepEqual(await page.locator('[data-import-use]').evaluateAll((els) => els.map((el) => el.checked)), [true, true, false, false]);
  await page.check('[data-import-use="2"]');
  await page.click('#btn-import-confirm');
  assert.deepEqual(await names(), ['Moo Testhoof', 'Grim Testbone', 'Fern Testleaf'], 'ticking one brings it back');
  assert.deepEqual((await roster()).skipped, ['gale testwind']);
});

test('every zone is on the questing page once, and old ticks survive', async () => {
  const { routes, moreZones, races } = await data();
  const all = { horde: 22, alliance: 13 };
  for (const [faction, zones] of Object.entries(moreZones)) {
    assert.equal(new Set([...routes[faction], ...zones].map((z) => z.id)).size, routes[faction].length + zones.length, 'zone ids are unique');
    assert.ok(zones.length >= all[faction]);
  }
  for (const [race, { faction, startZone, classes }] of Object.entries(races)) {
    await load({ class: classes[0], race, level: 20, questRoute: [{ id: routes[faction][2].id, checked: true }] });
    await page.click('#tab-questing');
    const names = (await page.locator('#view-questing .zone-name').allInnerTexts()).map((n) => n.replace(/ \(Lv.*$/s, ''));
    const start = startZone.label.replace(/ \(Lv.*$/, '');
    assert.equal(names.filter((n) => n === start).length, 1, `${race} sees ${start} once`);
    assert.equal(new Set(names).size, names.length, `${race} has no repeated zone`);
    assert.ok((await page.innerText('#route-progress-text')).startsWith('1 / '));
  }
});

test('extra zones can be ticked and fill in when the route is done', async () => {
  await load({ race: 'orc', class: 'warrior', level: 37 });
  assert.match(await dashboard(), /Arathi Highlands \/ Badlands/);
  assert.match(await dashboard(), /Also fits your level: Desolace[^\n]*and \d+ more/);
  await page.click('#tab-questing');
  await page.check('[data-route-id="desolace"]');
  await page.check('[data-route-id="arathi-badlands"]');
  await page.check('[data-route-id="more-riverglades"]');
  assert.match(await page.innerText('#more-progress-text'), /^1 \/ /);
  assert.ok((await saved()).questRoute.find((z) => z.id === 'more-riverglades').checked);
  await page.click('#tab-dashboard');
  assert.match(await dashboard(), /Where to quest\s+(Dustwallow Marsh|Swamp of Sorrows)/);
  assert.doesNotMatch(await dashboard(), /Riverglades/);
});

test('the Mount & Spells tab lists upcoming spells', async () => {
  await load({ level: 40, trainedLevel: 38 });
  await page.click('#tab-gold');
  const spells = () => page.innerText('#upcoming-spells');
  assert.match(await spells(), /Ready to learn now\s+Level 40[\s\S]*Dire Bear Form new[\s\S]*Coming up\s+Level 42\s*in 2 levels/);
  assert.doesNotMatch(await spells(), /Level 48/);
  await page.click('[data-spells="trained"]');
  assert.equal((await saved()).trainedLevel, 40);
  assert.doesNotMatch(await spells(), /Ready to learn now/);
  await page.click('[data-spells="all"]');
  assert.match(await spells(), /Level 60\s*in 20 levels/);
  assert.match(await spells(), /Demoralizing Roar rank 4/);
  await page.check('#new-spells-only');
  assert.match(await spells(), /Barkskin new/);
  assert.doesNotMatch(await spells(), /rank \d/);
  await setLevel(60);
  assert.match(await spells(), /Nothing left to learn/);
});

test('upcoming spells work for every class at every level', async () => {
  const { classes, races } = await data();
  for (const cls of Object.keys(classes)) {
    const race = Object.keys(races).find((r) => races[r].classes.includes(cls));
    await load({ class: cls, race, level: 1 });
    await page.click('#tab-gold');
    for (const level of [1, 9, 23, 41, 59, 60]) {
      await setLevel(level);
      const text = await page.innerText('#upcoming-spells');
      assert.ok(level === 60 ? /Nothing left/.test(text) : /in \d+ levels?/.test(text), `${cls} ${level}`);
    }
  }
});

test('macros are valid and only use spells the class has by then', async () => {
  const { classes, generalMacros } = await data();
  const COMMANDS = ['#showtooltip', '/cast', '/castsequence', '/startattack', '/stopattack', '/stopcasting', '/stopmacro', '/cancelform', '/cancelaura', '/petattack', '/petfollow', '/targetenemy', '/assist', '/focus', '/clearfocus', '/use'];
  // Known from level 1, or taught outside the trainer list
  const START = { warrior: ['Heroic Strike', 'Battle Stance'], paladin: ['Holy Light'], hunter: ['Auto Shot'], priest: ['Shoot'], mage: ['Shoot'], warlock: ['Shoot', 'Immolate'], shaman: ['Healing Wave'], druid: ['Healing Touch'], rogue: ['Sinister Strike', 'Eviscerate'] };
  for (const [id, cls] of Object.entries({ ...classes, general: { macros: generalMacros, training: {}, trees: [] } })) {
    assert.ok(cls.macros.length >= (id === 'general' ? 4 : 6), id);
    assert.equal(new Set(cls.macros.map((m) => m.name)).size, cls.macros.length);
    const learned = {};
    for (const [level, list] of Object.entries(cls.training)) {
      for (const entry of list.map((e) => e.replace(/ \(\w+\)$/, ''))) if (!/ \d+$/.test(entry)) learned[entry] ??= Number(level);
    }
    const talents = cls.trees.flatMap((t) => t.talents);
    for (const macro of cls.macros) {
      const where = `${id}: ${macro.name}`;
      assert.ok(macro.text.length <= 255, `${where} fits in a macro`);
      assert.equal((macro.text.match(/\[/g) || []).length, (macro.text.match(/\]/g) || []).length, where);
      const talent = macro.talent && talents.find((t) => t.name === macro.talent);
      if (macro.talent) assert.equal(macro.level, 10 + talent.tier * 5, `${where} talent level`);
      for (const line of macro.text.split('\n')) {
        const [command] = line.split(' ');
        assert.ok(COMMANDS.includes(command), `${where} uses ${command}`);
        if (!/^(#showtooltip|\/cast|\/castsequence|\/cancelaura)$/.test(command)) continue;
        const spells = line.slice(command.length).replace(/\[[^\]]*\]/g, '').replace(/reset=\S+/, '').split(/[;,]/).map((s) => s.trim().replace(/^!/, '')).filter((s) => s && !/^\d+$/.test(s));
        for (const spell of spells) {
          assert.ok(spell === macro.talent || START[id]?.includes(spell) || learned[spell] <= macro.level, `${where} needs ${spell} (${learned[spell]})`);
        }
      }
    }
  }
});

test('the macros page follows the character and copies text', async () => {
  await load({ class: 'mage', race: 'troll', level: 24 });
  await page.click('#tab-rotations');
  const card = (name) => page.locator('#macros-list li', { hasText: name });
  assert.doesNotMatch(await card('Counterspell your focus').innerText(), /At level/);
  assert.match(await card('Ice Block on and off').innerText(), /Needs the Ice Block talent/);
  await setLevel(20);
  assert.match(await card('Counterspell your focus').innerText(), /At level 24/);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copied = text; } } }));
  await card('Counterspell your focus').locator('button').click();
  assert.equal(await page.evaluate(() => window.copied), '#showtooltip\n/stopcasting\n/cast [@focus,harm,nodead][harm,nodead] Counterspell');
  await load({ class: 'warrior', race: 'orc', level: 30 });
  await page.click('#tab-rotations');
  assert.equal(await page.innerText('#macros-title'), 'Warrior Macros');
  assert.equal(await page.locator('#general-macros-list li').count(), 4);
});

const rotation = async (i = 0) => {
  const card = page.locator('#rotations-list > div').nth(i);
  return { text: await card.innerText(), steps: (await card.locator('ol li:not([aria-hidden])').allInnerTexts()).map((s) => s.trim()) };
};

test('every rotation only shows abilities known at that level', async () => {
  const { classes } = await data();
  for (const [id, cls] of Object.entries(classes)) {
    const talents = cls.trees.flatMap((t) => t.talents);
    for (const spec of cls.rotations) {
      spec.builds.forEach((b) => assert.ok(cls.builds.some((x) => x.id === b), `${id}: ${b}`));
      spec.trees.forEach((t) => assert.ok(cls.trees.some((x) => x.id === t), `${id}: ${t}`));
      for (const step of spec.rows.flatMap((r) => r.steps)) {
        assert.ok(step.talent ? talents.some((t) => t.id === step.talent) : step.level >= 1 && step.level <= 60, `${id} ${spec.name}: ${step.name}`);
        if (step.untilTalent) assert.ok(talents.some((t) => t.id === step.untilTalent));
        if (step.level && step.until) assert.ok(step.until > step.level, `${id} ${spec.name}: ${step.name} never shows`);
      }
    }
    cls.builds.forEach((b) => assert.ok(cls.rotations.some((r) => r.builds.includes(b.id)), `${id}: no rotation for ${b.id}`));
  }
});

test('every spec has something to do at every level', async () => {
  const { classes, races } = await data();
  for (const cls of Object.keys(classes)) {
    await load({ class: cls, race: Object.keys(races).find((r) => races[r].classes.includes(cls)), level: 1 });
    await page.click('#tab-rotations');
    for (const level of [1, 2, 5, 9, 10, 15, 19, 20, 25, 30, 38, 40, 45, 50, 60]) {
      await setLevel(level);
      const counts = await page.locator('#rotations-list > div').evaluateAll((cards) => cards.map((c) => [c.querySelector('h3').textContent, c.querySelectorAll('ol li:not([aria-hidden])').length, c.querySelectorAll('ul li').length]));
      assert.equal(counts.length, classes[cls].rotations.length);
      counts.forEach(([name, steps]) => assert.ok(steps >= (level < 10 ? 1 : 3), `${cls} ${name} at ${level}: ${steps}`));
    }
  }
});

test('the rotation follows level, build and talents', async () => {
  await load({ level: 9 });
  await page.click('#tab-rotations');
  let mine = await rotation();
  assert.match(mine.text, /Cat Form \(Feral DPS\)[\s\S]*Your spec/);
  assert.ok(mine.steps.includes('Wrath') && !mine.steps.includes('Maul'));
  assert.match(mine.text, /Coming up:[^\n]*level 10: [^\n]*Bear Form/);
  await setLevel(15);
  mine = await rotation();
  assert.ok(mine.steps.includes('Maul') && !mine.steps.includes('Rake'));
  await setLevel(24);
  mine = await rotation();
  assert.ok(mine.steps.includes('Rake') && !mine.steps.includes('Wrath'));
  assert.match(await page.innerText('#rotations-note'), /assume the recommended build/);

  await load({ class: 'warrior', race: 'orc', level: 40, build: 'fury' });
  await page.click('#tab-rotations');
  assert.ok((await rotation()).steps.includes('Bloodthirst'), 'assumes the build when no talents are added');
  // Own talents decide once there are any
  await load({ class: 'warrior', race: 'orc', level: 40, build: 'arms', talents: { cruelty: 5 } });
  await page.click('#tab-rotations');
  mine = await rotation();
  assert.match(mine.text, /^Fury/);
  assert.ok(!mine.steps.includes('Bloodthirst'));
});

// Folder access needs a secure page. The browser's private storage stands in for the helper's folder.
const SECURE = 'https://tracker.test/';
Object.keys(FILES).forEach((url) => { FILES[url.replace(URL, SECURE)] = FILES[url]; });
const writeGame = (files) => page.evaluate(async (list) => {
  const folder = await navigator.storage.getDirectory();
  for (const [name, text] of list) {
    const file = await (await folder.getFileHandle(name, { create: true })).createWritable();
    await file.write(text);
    await file.close();
  }
}, files);
// Remembering a folder is tested in a normal profile, as people use it. Test pages are private windows
// otherwise, and Chrome 153 crashes there when it loads a remembered folder.
const useFolder = async (t) => {
  const profile = mkdtempSync(join(tmpdir(), 'tracker-'));
  const context = await chromium.launchPersistentContext(profile);
  t.after(async () => {
    await context.close();
    rmSync(profile, { recursive: true, force: true });
  });
  await page.close();
  await openPage(context);
  await page.addInitScript(() => { window.showDirectoryPicker = () => navigator.storage.getDirectory(); });
};
const status = () => page.innerText('#refresh-status');
const lookAgain = () => page.evaluate(() => window.dispatchEvent(new Event('focus')));

test('auto-refresh updates characters on opening and while open', async (t) => {
  await useFolder(t);
  await page.goto(SECURE);
  await load({ name: 'Moo Testhoof', level: 39, currentGold: 46, talents: { ferocity: 5 } });
  await page.click('#btn-import');
  await page.click('#btn-auto-on');
  await page.waitForFunction(() => /No addon files/.test(document.getElementById('import-error').textContent));

  await writeGame([['Syndicator.lua', SYNDICATOR], ['Mastercraft.lua', MASTERCRAFT]]);
  await page.click('#btn-auto-on');
  await page.waitForSelector('#import-review:not(.hidden)');
  for (const i of [1, 2]) await page.uncheck(`[data-import-use="${i}"]`);
  await page.click('#btn-import-confirm');
  assert.deepEqual((await roster()).characters.map((c) => [c.name, c.level]), [['Moo Testhoof', 40], ['Gale Testwind', 8]]);
  assert.match(await status(), /Auto-refresh on • Last game save/);

  // An edit made here stays until the game saves again
  await setLevel(41);
  await page.reload();
  await page.waitForFunction(() => /Last game save/.test(document.getElementById('refresh-status').textContent));
  await lookAgain();
  assert.equal((await saved()).level, 41);

  await writeGame([['Syndicator.lua', SYNDICATOR.replaceAll('::::::::40:', '::::::::42:').replace('212784', '300000')]]);
  await lookAgain();
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).characters[0].level === 42, KEY);
  assert.deepEqual([(await saved()).currentGold, (await saved()).talents], [30, { ferocity: 5 }]);
  assert.equal(await page.inputValue('#level-input'), '42', 'the page shows the new level');
  assert.ok(await page.isHidden('#btn-refresh'), 'characters left out before are not offered again');

  // A save made while the tracker was closed
  await writeGame([['Syndicator.lua', SYNDICATOR.replaceAll('::::::::40:', '::::::::43:').replace('"Characters"] = {', `"Characters"] = {\n${syndicatorChar('New Testling', 'MAGE', 'Troll', 'Horde', 5, 3)}`)]]);
  await page.reload();
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).characters[0].level === 43, KEY);
  assert.equal((await roster()).characters.length, 2, 'new characters are not added without asking');
  await page.waitForSelector('#btn-refresh:not(.hidden)');
  assert.equal(await page.innerText('#btn-refresh'), 'Review 1 new character');
  await page.click('#btn-import');
  await page.click('#btn-auto-off');
  await page.waitForFunction(() => document.getElementById('toast-msg').textContent === 'Auto-refresh turned off');
  await page.reload();
  assert.ok(await page.isHidden('#refresh-status'));
});

test('auto-refresh waits while someone is typing and ignores half-written files', async (t) => {
  await useFolder(t);
  await page.goto(SECURE);
  await load({ name: 'Moo Testhoof', level: 39 });
  await writeGame([['Syndicator.lua', SYNDICATOR]]);
  await page.click('#btn-import');
  await page.click('#btn-auto-on');
  await page.waitForSelector('#import-review:not(.hidden)');
  await page.click('#btn-import-confirm');
  await writeGame([['Syndicator.lua', SYNDICATOR.replaceAll('::::::::40:', '::::::::42:').slice(0, 500)]]);
  await lookAgain();
  await page.waitForTimeout(200);
  assert.equal((await saved()).level, 40);
  await writeGame([['Syndicator.lua', SYNDICATOR.replaceAll('::::::::40:', '::::::::42:')]]);
  await page.focus('#current-gold, #level-input');
  await lookAgain();
  await page.waitForTimeout(200);
  assert.equal((await saved()).level, 40, 'nothing changes while a box is being edited');
  await page.evaluate(() => document.activeElement.blur());
  await lookAgain();
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).characters[0].level === 42, KEY);
});

test('auto-refresh asks when the browser needs permission, and explains itself elsewhere', async (t) => {
  await useFolder(t);
  await page.addInitScript(() => {
    let state = localStorage.getItem('deny') ? 'prompt' : 'granted';
    FileSystemHandle.prototype.queryPermission = async () => state;
    FileSystemHandle.prototype.requestPermission = async () => (state = 'granted');
  });
  await page.goto(SECURE);
  await load({ name: 'Moo Testhoof', level: 39 });
  await writeGame([['Syndicator.lua', SYNDICATOR]]);
  await page.click('#btn-import');
  await page.click('#btn-auto-on');
  await page.waitForSelector('#import-review:not(.hidden)');
  await page.click('#btn-import-cancel');
  await page.evaluate(() => localStorage.setItem('deny', '1'));
  await page.reload();
  await page.waitForSelector('#btn-refresh:not(.hidden)');
  assert.match(await status(), /Allow on every visit/);
  await page.click('#btn-refresh');
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).characters[0].level === 40, KEY);

  await page.addInitScript(() => { delete window.showDirectoryPicker; delete Window.prototype.showDirectoryPicker; });
  await page.reload();
  await page.click('#btn-import');
  assert.ok(await page.isVisible('#auto-unsupported'));
  assert.ok(await page.isHidden('#auto-off'));
});

test('the helper is a Windows script that only copies files out of the game folder', () => {
  const cmd = read('../helper/wow-tracker-sync.cmd');
  assert.ok(cmd.split('\n').slice(0, -1).every((l) => l.endsWith('\r')), 'Windows line endings');
  const labels = [...cmd.matchAll(/^:(\w+)/gm)].map((m) => m[1]);
  for (const [, name] of cmd.matchAll(/(?:goto|call) :?(\w+)/g)) assert.ok(labels.includes(name) || name === 'find', name);
  assert.match(cmd, /xcopy \/d \/y "%SRC%\\%%F.lua" "%DEST%\\"/);
  assert.match(cmd, /WScript\.Shell"\)\.Run .* run""", 0, False/, 'starts with Windows without a window');
  assert.doesNotMatch(cmd, /\/MIR|\/MOV|\/PURGE|curl|http|powershell|del "%SRC/i);
});

test('the page asks for the current quest files, and every zone has one', async () => {
  assert.ok(html.includes(`QUEST_VERSION = '${questVersion}'`), `index.html should set QUEST_VERSION to ${questVersion}`);
  const { routes, moreZones, races } = await data();
  const labels = [...routes.horde, ...routes.alliance, ...moreZones.horde, ...moreZones.alliance, ...Object.values(races).flatMap((r) => [r.startZone, r.secondZone].filter(Boolean))].map((z) => z.label).filter(Boolean);
  const stops = Object.fromEntries([...html.matchAll(/^ {8}'(.+)': \[(.*)\],?$/gm)].map((m) => [m[1], m[2].split(', ').map((z) => z.slice(1, -1))]));
  for (const label of labels) {
    const name = label.replace(/ \(Lv.*$/, '');
    for (const zone of stops[name] || name.split(' / ')) {
      if (zone === 'Deadwind Pass') continue;
      assert.ok(questFiles.includes(`${zone.toLowerCase().replace(/[^a-z]+/g, '-')}.json`), zone);
    }
  }
});

test('quest files are complete and consistent', () => {
  const seen = new Set();
  for (const file of questFiles) {
    const { zone, names, quests } = JSON.parse(read(`../data/quests/${file}`));
    const ids = new Set(quests.map((q) => q.i));
    for (const q of quests) {
      const where = `${zone}: ${q.n} (${q.i})`;
      assert.ok(!seen.has(q.i), `${where} is in two zones`);
      seen.add(q.i);
      assert.ok(q.n && q.l >= 1 && q.l <= 60 && q.m >= 1 && q.g[0] && q.g[1] >= 0 && q.g[1] <= 100 && q.g[2] >= 0 && q.g[2] <= 100, where);
      [...(q.p || []), ...(q.pa || [])].forEach((id) => assert.ok(ids.has(id) || names[id], `${where} needs unknown quest ${id}`));
      assert.ok(q.t === undefined || 'edrp'.includes(q.t), `${where} type`);
      assert.ok(!(q.t && q.el), `${where} has one difficulty tag`);
      (q.o || []).forEach(([kind, name]) => assert.ok('kdgtenuw'.includes(kind) && (name || kind === 'e') && !/credit|marker|doodad|[<>]/i.test(name), `${where}: ${name}`));
    }
  }
  assert.ok(seen.size > 4000);
});

const openQuests = async (zone) => {
  await page.click('#tab-questing');
  await page.click(`[data-zone-quests="${zone}"]`);
  await page.waitForSelector('[data-zone-panel]');
};
const quest = (name) => page.locator('[data-zone-panel] li', { hasText: name });

test('a zone lists quests with pick-up, steps and turn-in, and follows progress', async () => {
  await load({ class: 'warrior', race: 'orc', level: 7 });
  await openQuests('mulgore-durotar');
  const card = await quest('Vanquish the Betrayers').innerText();
  assert.match(card, /Pick up\s+Gar'Thok, Razor Hill \(52, 43\)/);
  assert.match(card, /Kill 10 × Kul Tiras Sailor • Tiragarde Keep \(58, 56\)/);
  assert.match(card, /Turn in\s+Back to Gar'Thok/);
  assert.equal(await quest('Encroachment').count() > 0, true);

  const id = Number(await quest('Vanquish the Betrayers').locator('input').getAttribute('data-quest-id'));
  await quest('Vanquish the Betrayers').locator('input').click();
  assert.ok((await saved()).questsDone.includes(id));
  assert.equal(await quest('Vanquish the Betrayers').count(), 0, 'finished quests leave the ready list');
  await page.click('[data-quest-view="done"]');
  assert.equal(await quest('Vanquish the Betrayers').count(), 1);
  await quest('Vanquish the Betrayers').locator('input').click();
  assert.ok(!(await saved()).questsDone.includes(id));

  await page.click('[data-quest-view="later"]');
  assert.match(await page.innerText('[data-zone-panel]'), /From level \d+/);
  assert.match(await page.innerText('[data-zone-panel]'), /After /);
  await page.click('[data-zone-quests="mulgore-durotar"]');
  assert.equal(await page.locator('[data-zone-panel]').count(), 0);
});

test('quests are marked Elite, Dungeon, Raid or PvP', async () => {
  await load({ class: 'warrior', race: 'orc', level: 60 });
  const all = questFiles.map((f) => JSON.parse(read(`../data/quests/${f}`))).flatMap((f) => f.quests);
  const count = (type) => all.filter((q) => q.t === type).length;
  assert.ok(count('e') > 200 && count('d') > 300 && count('r') > 100 && count('p') > 80);
  assert.ok(all.filter((q) => q.n.startsWith('A Donation of')).every((q) => !q.t && !q.el), 'cloth donations are not elite');
  await page.click('#tab-questing');
  for (const zone of ['tanaris', 'stranglethorn-vale', 'durotar']) {
    const { zone: name, quests } = JSON.parse(read(`../data/quests/${zone}.json`));
    const id = await page.locator('[data-zone-quests]').evaluateAll((els, n) => els.find((e) => e.closest('li').textContent.includes(n))?.dataset.zoneQuests, name);
    await page.click(`[data-zone-quests="${id}"]`);
    await page.waitForSelector(`[data-zone-panel="${name}"]`);
    await page.locator('[data-quest-view="all"]').first().click();
    for (const [type, label] of [['e', 'Elite'], ['d', 'Dungeon'], ['r', 'Raid'], ['p', 'PvP']]) {
      for (const q of quests.filter((x) => x.t === type)) {
        const box = page.locator(`[data-quest-id="${q.i}"]`);
        if (await box.count()) assert.ok((await box.locator('xpath=..//span').allInnerTexts()).includes(label), `${q.n} says ${label}`);
      }
    }
    await page.click(`[data-zone-quests="${id}"]`);
  }
});

test('finishing a later quest also finishes the ones before it', async () => {
  await load({ class: 'warrior', race: 'orc', level: 60 });
  await openQuests('mulgore-durotar');
  const { quests } = JSON.parse(read('../data/quests/durotar.json'));
  const later = quests.find((q) => q.r === 'H' && !q.c && !q.x && q.p?.length === 1 && quests.some((e) => e.i === q.p[0] && e.r === 'H' && !e.c && !e.x));
  await page.click('[data-quest-view="all"]');
  await page.check(`[data-quest-id="${later.i}"]`);
  const { questsDone } = await saved();
  assert.ok(questsDone.includes(later.i) && questsDone.includes(later.p[0]));
});

test('quests fit the race and class, and every zone reads well', async () => {
  const { races } = await data();
  for (const [cls, race] of [['druid', 'tauren'], ['paladin', 'human']]) {
    await load({ class: cls, race, level: 60 });
    await page.click('#tab-questing');
    await page.waitForSelector('[data-zone-quests]');
    for (const id of await page.locator('[data-zone-quests]').evaluateAll((els) => els.map((e) => e.dataset.zoneQuests))) {
      await page.click(`[data-zone-quests="${id}"]`);
      await page.waitForFunction((z) => !/Loading/.test(document.querySelector(`[data-zone-quests="${z}"]`).closest('li').textContent), id);
      if (!(await page.locator('[data-quest-view="all"][aria-pressed="true"]').count()) && await page.locator('[data-quest-view="all"]').count()) await page.locator('[data-quest-view="all"]').first().click();
      const text = await page.locator(`[data-zone-quests="${id}"]`).locator('xpath=ancestor::li[1]').innerText();
      assert.doesNotMatch(text, /undefined|null|NaN|Could not load|\(\d+\)$/m, `${race} ${id}`);
      if (id !== 'more-deadwind-pass') assert.match(text, /Pick up/, `${race} ${id} has quests`);
      await page.click(`[data-zone-quests="${id}"]`);
    }
  }
  assert.equal(Object.keys(races).length, 10);
});

test('finished quests come in from Questie and add to ones ticked here', async () => {
  await load({ name: 'Moo Testhoof', level: 40, questsDone: [5] });
  await pick([...GAME_FILES, lua('Questie.lua', QUESTIE)]);
  await page.waitForSelector('#import-review:not(.hidden)');
  assert.match(await page.innerText('#import-changes-0'), /2 finished quests/);
  await page.click('#btn-import-confirm');
  assert.deepEqual((await saved()).questsDone, [5, 784, 787]);
});

test('a zone that cannot load says so and can be tried again', async () => {
  await load({ class: 'warrior', race: 'orc', level: 7 });
  await page.route('**/durotar.json*', (route) => route.abort());
  await page.click('#tab-questing');
  await page.click('[data-zone-quests="mulgore-durotar"]');
  await page.waitForSelector('text=Could not load Durotar quests');
  await page.unroute('**/durotar.json*');
  await page.click('[data-zone-quests="mulgore-durotar"]');
  await page.click('[data-zone-quests="mulgore-durotar"]');
  await page.waitForSelector('[data-zone-panel="Durotar"]');
});

test('the page stays tidy: tabs in reach, tab kept on refresh, phone header folded', async () => {
  await load({ name: 'Moo', class: 'druid', race: 'tauren', level: 40, professions: { primary: [{ id: 'skinning', active: true, skill: 180, maxCap: 225 }, { id: 'mining', active: false, skill: 60, maxCap: 75 }], secondary: [] } });
  await page.addScriptTag({ content: "document.head.append(Object.assign(document.createElement('style'), { textContent: '.hidden{display:none}' }))" });
  await page.click('#tab-questing');
  await page.evaluate(() => window.scrollTo(0, 99999));
  assert.ok((await page.locator('#tab-bar').boundingBox()).y <= 1, 'tabs stay at the top');
  for (const tab of ['rotations', 'talents', 'professions']) {
    await page.evaluate(() => window.scrollTo(0, 99999));
    await page.evaluate((id) => document.getElementById(id).click(), `tab-${tab}`);
    const at = await page.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, `view-${tab}`);
    assert.ok(at >= 0 && at < 200, `${tab} starts at its top, not ${at}`);
  }
  assert.equal(await page.locator('[data-prof-skill="skinning"]').count(), 1);
  assert.equal(await page.locator('[data-prof-skill="mining"]').count(), 0, 'professions you do not have are one line');
  await page.check('[data-prof-active="mining"]');
  assert.equal(await page.inputValue('[data-prof-skill="mining"]'), '60');
  await page.reload();
  assert.ok(await page.isVisible('#view-professions'));

  assert.ok(await page.isVisible('#level-input'));
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.isHidden('#level-input'), 'folded on phones');
  await page.click('#btn-header-tools');
  assert.ok(await page.isVisible('#level-input'));
  assert.equal(await page.getAttribute('#btn-header-tools', 'aria-expanded'), 'true');
});
