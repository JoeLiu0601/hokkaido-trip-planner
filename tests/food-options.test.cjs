const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const timing = fs.readFileSync(path.join(root, 'timing-drafts.js'), 'utf8');
const section = (a, b) => source.slice(source.indexOf(a), source.indexOf(b));

function setup() {
  const state = { selectedDay: 2, plan: {}, mealPlan: { 2: { lunch: { note: '保留的餐食資料' } } } };
  let edits = 0;
  const runtime = vm.runInNewContext(timing + '\n' + source.slice(0, source.indexOf('const state ='))
    + section('const dayOptionalSpots =', 'function renderDayTabs()')
    + section('function getDailyTimingDraft(', 'function getTimingDraftForStop(')
    + section('function spotById(', 'function getSpotLogistics(')
    + '\n({ buildPlan, getDayTwoLunchInsertionIndex, getDayDinnerInsertionIndex, getDayThreeLunchInsertionIndex, bindDayOptionButtons, dayOptionalSpots, isDailyTimingDraftApplicable })',
  { window: {}, state, markDirty() { edits++; }, render() {}, recordChange() {} });
  state.plan = runtime.buildPlan();
  function choose(id, day = 2) {
    let click;
    const button = { dataset: { dayOption: id }, addEventListener(event, callback) { click = callback; } };
    runtime.bindDayOptionButtons({ querySelectorAll: () => [button] }, day, runtime.dayOptionalSpots[day]);
    click();
  }
  return { state, runtime, choose, edits: () => edits };
}

test('D2 candidates follow Hinode, fall back before lunch/terrace and stay out of Plan B', () => {
  const c = setup(), f = c.runtime.getDayTwoLunchInsertionIndex;
  assert.equal(f(c.state.plan[2]), -1);
  assert.equal(f(['hinode-park','ningle-terrace']), 1);
  assert.equal(f(['kamifurano-mansaku', 'ningle-terrace']), -1);
  assert.equal(f(['biei-shrine', 'ningle-terrace']), 1);
  assert.equal(f(['shiroi-koibito-park', 'sapporo-susukino']), -1);
  c.state.selectedDay = 3;
  assert.equal(f(['hinode-park']), -1);
});

test('D3 lunch replaces Naruto in place, restores it on change and leaves other days untouched', () => {
  const c = setup();
  c.state.selectedDay = 3;
  assert.ok(!c.state.plan[3].includes('wakadori-naruto-honten'));
  c.state.plan[3].splice(c.state.plan[3].indexOf('taisho-glass'), 0, 'wakadori-naruto-honten');
  const original = Array.from(c.state.plan[3]);
  const otherDays = JSON.stringify(Object.fromEntries(Object.entries(c.state.plan).filter(([day]) => day !== '3')));
  const lunch = original.indexOf('wakadori-naruto-honten');
  assert.equal(c.runtime.getDayThreeLunchInsertionIndex(original), lunch);
  assert.equal(c.runtime.isDailyTimingDraftApplicable(3), true);
  c.choose('otaru-takeda', 3);
  assert.equal(c.state.plan[3][lunch], 'otaru-takeda');
  assert.equal(c.state.plan[3].includes('wakadori-naruto-honten'), false);
  assert.equal(c.runtime.isDailyTimingDraftApplicable(3), true);
  c.choose('otaru-takeda', 3);
  assert.equal(c.edits(), 1);
  c.choose('wakadori-naruto-honten', 3);
  assert.deepEqual(Array.from(c.state.plan[3]), original);
  assert.equal(c.runtime.isDailyTimingDraftApplicable(3), true);
  c.choose('otaru-new-sanko', 3);
  assert.equal(c.state.plan[3][lunch], 'otaru-new-sanko');
  assert.equal(c.state.plan[3].includes('wakadori-naruto-honten'), false);
  assert.equal(c.runtime.isDailyTimingDraftApplicable(3), true);
  c.state.plan[3].splice(lunch, 0, 'wakadori-naruto-honten');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(3), false, 'two lunch choices must not keep a single-meal schedule');
  c.choose('otaru-new-sanko', 3);
  assert.equal(c.state.plan[3].filter(id => id === 'otaru-new-sanko').length, 1);
  c.choose('wakadori-naruto-honten', 3);
  assert.deepEqual(Array.from(c.state.plan[3]), original);
  assert.equal(JSON.stringify(Object.fromEntries(Object.entries(c.state.plan).filter(([day]) => day !== '3'))), otherDays);
});

test('D3 lunch refuses cross-day duplicates and ignores clicks after switching days', () => {
  const c = setup();
  c.state.selectedDay = 3;
  c.state.plan[6].push('otaru-takeda');
  const before = JSON.stringify(c.state.plan);
  c.choose('otaru-takeda', 3);
  assert.equal(JSON.stringify(c.state.plan), before);
  c.state.plan[6].pop();
  c.state.selectedDay = 2;
  c.choose('otaru-takeda', 3);
  assert.equal(c.edits(), 0);
});

test('D3 dinner choices replace each other after the canal while retaining lunch', () => {
  const c = setup();
  c.state.selectedDay = 3;
  c.choose('otaru-new-sanko', 3);
  const original = Array.from(c.state.plan[3]);
  const anchor = original.indexOf('otaru-canal') + 1;
  assert.equal(c.runtime.getDayDinnerInsertionIndex(original), anchor);
  for (const dinner of ['otaru-iso', 'otaru-waraku-sushi']) {
    c.choose(dinner, 3);
    assert.deepEqual(Array.from(c.state.plan[3]), [...original.slice(0, anchor), dinner, ...original.slice(anchor)]);
  }
  c.choose('otaru-waraku-sushi', 3);
  assert.equal(c.edits(), 3);
  c.state.plan[3] = original.filter(id => id !== 'otaru-canal');
  c.choose('otaru-iso', 3);
  assert.equal(c.edits(), 3);
});

test('D5 evening shopping stays after the park and preserves the D6 shopping', () => {
  const c = setup();
  c.state.plan[5].splice(-2,2,'totori-honten','tanukikoji-shopping-street');
  c.state.selectedDay = 5;
  const before = JSON.stringify(c.state.plan[6]);
  assert.equal(c.runtime.isDailyTimingDraftApplicable(5), true);
  c.choose('stellar-place', 5);
  c.choose('tokyu-sapporo', 5);
  assert.equal(c.edits(), 0);
  c.choose('cocono-susukino', 5);
  c.choose('cocono-susukino', 5);
  assert.deepEqual(Array.from(c.state.plan[5]).slice(-5), ['hokkaido-university','shiroi-koibito-park','totori-honten','cocono-susukino','tanukikoji-shopping-street']);
  assert.equal(c.edits(), 1);
  c.state.selectedDay = 6;
  c.choose('cocono-susukino', 6);
  assert.equal(c.edits(), 1);
  assert.equal(JSON.stringify(c.state.plan[6]), before);
});

test('D5 dinner choice replaces one stop and keeps the existing shopping and timing', () => {
  const c = setup();
  c.state.plan[5].splice(-2,2,'totori-honten','tanukikoji-shopping-street');
  c.state.selectedDay = 5;
  c.choose('cocono-susukino', 5);
  const main = Array.from(c.state.plan[5]);
  const before = JSON.stringify(c.state.plan);
  const dinner = main.indexOf('totori-honten');
  assert.equal(c.runtime.getDayDinnerInsertionIndex(main), dinner);
  c.choose('tokuju-k-place', 5);
  assert.deepEqual(Array.from(c.state.plan[5]), main.with(dinner, 'tokuju-k-place'));
  c.choose('tokuju-k-place', 5);
  assert.equal(c.edits(), 2);
  c.choose('tamura-odori-bisse', 5);
  assert.deepEqual(Array.from(c.state.plan[5]), main.with(dinner, 'tamura-odori-bisse'));
  c.choose('gourmands-ito', 5);
  assert.deepEqual(Array.from(c.state.plan[5]), main.with(dinner, 'gourmands-ito'));
  c.choose('totori-honten', 5);
  assert.equal(JSON.stringify(c.state.plan), before);
  c.state.plan[5] = main.filter(id => id !== 'cocono-susukino');
  for (const candidate of ['tokuju-k-place', 'tamura-odori-bisse', 'gourmands-ito', 'totori-honten']) {
    c.choose(candidate, 5);
    assert.equal(c.runtime.isDailyTimingDraftApplicable(5), true);
  }
});

test('D6 optional purchases stay near their anchors, avoid duplicates and preserve other days', () => {
  const c = setup();
  c.state.selectedDay = 6;
  c.state.plan[5].push('tanukikoji-shopping-street');
  c.choose('tanukikoji-shopping-street', 6);
  assert.equal(c.edits(), 0, 'D6 must not duplicate the street already planned on D5');
  c.state.plan[5] = c.state.plan[5].filter(id => id !== 'tanukikoji-shopping-street');
  const before = JSON.stringify(c.state.plan);
  function choose(id) {
    let click;
    const button = { dataset: { dayOption: id }, addEventListener(event, callback) { click = callback; } };
    c.runtime.bindDayOptionButtons({ querySelectorAll: () => [button] }, 6, c.runtime.dayOptionalSpots[6]);
    click();
  }
  choose('rokkatei-ario-sapporo');
  choose('donki-tanukikoji');
  choose('tanukikoji-shopping-street');
  choose('sandria-honten');
  choose('donki-tanukikoji');
  const stops = c.state.plan[6];
  assert.equal(stops[stops.indexOf('ario-sapporo') + 1], 'rokkatei-ario-sapporo');
  assert.equal(stops[stops.indexOf('3coins-pole-town') + 1], 'tanukikoji-shopping-street');
  assert.equal(stops[stops.indexOf('tanukikoji-shopping-street') + 1], 'donki-tanukikoji');
  assert.equal(stops.filter(id => id === 'donki-tanukikoji').length, 1);
  assert.ok(!stops.includes('sandria-honten'), 'D6 must not duplicate the D3 breakfast purchase');
  assert.equal(c.edits(), 3);
  const after = JSON.parse(JSON.stringify(c.state.plan));
  after[6] = JSON.parse(before)[6];
  assert.equal(JSON.stringify(after), before);
});

test('Mansaku replaces a previously stored retired lunch and preserves stored meals', () => {
  const c = setup(), meals = JSON.stringify(c.state.mealPlan), d6 = JSON.stringify(c.state.plan[6]);
  c.choose('kamifurano-marumasu');
  assert.equal(c.edits(), 0, 'the retired candidate can no longer be selected');
  c.state.plan[2].splice(c.state.plan[2].indexOf('hinode-park') + 1, 0, 'kamifurano-marumasu');
  c.choose('kamifurano-mansaku');
  assert.ok(!c.state.plan[2].includes('kamifurano-marumasu'));
  assert.equal(c.state.plan[2][c.state.plan[2].indexOf('hinode-park') + 1], 'kamifurano-mansaku');
  assert.equal(c.state.plan[2].filter(id => id === 'kamifurano-mansaku').length, 1);
  c.choose('kamifurano-mansaku');
  assert.equal(c.edits(), 1);
  assert.equal(JSON.stringify(c.state.mealPlan), meals);
  assert.equal(JSON.stringify(c.state.plan[6]), d6);
});

test('D2 choice refuses an unrelated day, unknown ID or stale hidden-day click', () => {
  const c = setup();
  c.state.plan[6].push('kamifurano-mansaku');
  const before = JSON.stringify(c.state.plan);
  c.choose('kamifurano-mansaku');
  c.choose('not-a-restaurant');
  c.state.selectedDay = 3;
  c.choose('kamifurano-marumasu');
  assert.equal(JSON.stringify(c.state.plan), before);
  assert.equal(c.edits(), 0);
});

test('D2 dinner changes independently after the terrace, retaining the chosen lunch', () => {
  const c = setup();
  assert.equal(c.runtime.getDayDinnerInsertionIndex(c.state.plan[2]), c.state.plan[2].indexOf('ningle-terrace') + 1);
  assert.equal(c.runtime.getDayDinnerInsertionIndex(['sunagawa-highway-oasis', 'apa-sapporo-susukino-ekinishi', 'sapporo-susukino']), -1);
  c.choose('kamifurano-mansaku');
  c.choose('furano-kumagera');
  c.choose('furano-yuiga-doxon');
  assert.ok(c.state.plan[2].includes('kamifurano-mansaku'));
  assert.ok(!c.state.plan[2].includes('furano-kumagera'));
  assert.equal(c.state.plan[2][c.state.plan[2].indexOf('ningle-terrace') + 1], 'furano-yuiga-doxon');
  assert.equal(c.runtime.getDayDinnerInsertionIndex(c.state.plan[2]), c.state.plan[2].indexOf('furano-yuiga-doxon'));
});

test('D2 timing accepts one lunch and dinner but rejects two meals in either slot', () => {
  const c = setup();
  c.choose('kamifurano-mansaku');
  c.choose('furano-kumagera');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), true);
  c.state.plan[2].splice(c.state.plan[2].indexOf('kamifurano-mansaku'), 0, 'kamifurano-marumasu');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), false);
  c.choose('kamifurano-mansaku');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), true);
  c.state.plan[2].splice(c.state.plan[2].indexOf('furano-kumagera'), 0, 'furano-yuiga-doxon');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), false);
  c.choose('furano-kumagera');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), true);
  const withPark = Array.from(c.state.plan[2]);
  c.state.plan[2] = withPark.filter(id => id !== 'hinode-park');
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), false, 'removing the confirmed park must invalidate the original schedule');
  c.state.plan[2] = withPark;
});

test('D2 Lawson replaces restaurant dinner without changing lunch, other days or keeping restaurant times', () => {
  const c = setup();
  c.choose('kamifurano-mansaku');
  c.choose('furano-kumagera');
  const others = JSON.stringify(Object.fromEntries(Object.entries(c.state.plan).filter(([day]) => day !== '2')));
  c.choose('lawson-furano-kitanomine');
  const dinner = Array.from(c.state.plan[2]).filter(id => c.runtime.dayOptionalSpots[2].dinnerIds.includes(id));
  assert.deepEqual(dinner, ['lawson-furano-kitanomine']);
  assert.equal(c.state.plan[2][c.state.plan[2].indexOf('ningle-terrace') + 1], 'lawson-furano-kitanomine');
  assert.ok(c.state.plan[2].includes('kamifurano-mansaku'));
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), false, 'a short shopping stop must not reuse restaurant dinner times');
  c.choose('lawson-furano-kitanomine');
  assert.equal(c.state.plan[2].filter(id => id === 'lawson-furano-kitanomine').length, 1);
  c.choose('furano-yuiga-doxon');
  assert.ok(!c.state.plan[2].includes('lawson-furano-kitanomine'));
  assert.equal(c.runtime.isDailyTimingDraftApplicable(2), true);
  assert.equal(JSON.stringify(Object.fromEntries(Object.entries(c.state.plan).filter(([day]) => day !== '2'))), others);
});
