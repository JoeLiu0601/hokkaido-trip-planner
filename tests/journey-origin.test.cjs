const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const journey = fs.readFileSync(path.join(root, 'journey.js'), 'utf8');
const sceneSource = fs.readFileSync(path.join(root, 'journey-scenes.js'), 'utf8');
const section = (source, a, b) => source.slice(source.indexOf(a), source.indexOf(b));
const plain = value => JSON.parse(JSON.stringify(value));

function setup(times = {}, timingApplicable = () => true) {
  const state = { selectedDay: 2 }, statuses = {}, storage = {};
  const runtime = vm.runInNewContext(
    fs.readFileSync(path.join(root, 'timing-drafts.js'), 'utf8') + '\n' + app.slice(0, app.indexOf('const state ='))
    + sceneSource + '\nconst scenes = window.HOKKAIDO_SCENES; let selectedGroup = "A";'
    + section(app, 'function spotById(', 'function getSpotLogistics(')
    + section(app, 'function getAccommodationMapUrl(', 'function getDayFiveReturnUrl(')
    + section(journey, '  const companions =', '  const winterStops =')
    + section(journey, '  const winterStops =', '  const speeds =')
    + '\nconst travelTools = window.HOKKAIDO_TRAVEL_TOOLS;'
    + section(app, 'const dayOptionalSpots =', 'function airportBusTimetableHtml(')
    + section(app, 'function getDayDinnerInsertionIndex(', 'function dayDinnerOptionsHtml(')
    + section(app, 'function getDayThreeLunchInsertionIndex(', 'function dayThreeLunchOptionsHtml(')
    + section(journey, '  const mealChoicesByDay =', '  const dayTabs =')
    + section(journey, '  function dayTenRouteKey(', '  function progressKey(')
    + '\nlet playback = null, previewPosition = null, playing = false, previousFrameTime = null, animationFrame = null;'
    + section(journey, '  function playbackOrigin(', '  function timeLabel(')
    + section(journey, '  function timeLabel(', '  function winterFocusCardHtml(')
    + section(journey, '  function winterFocusCardHtml(', '  function focusCardHtml(')
    + section(journey, '  function nextMealChoice(', '  function durationText(')
    + section(journey, '  function renderOverview(', '  function setMode(')
    + '\nlet mode = "travel", inspectMapStop = false, progressContext = "", playbackContext = "", feedback = "", focusedCardKey = "", undoProgress = null, pendingMeal = null;'
    + section(journey, '  const mapsHotel =', '  switchButtons.forEach((button) => button.addEventListener')
    + '\n({buildPlan, dayDepartures, dayOneTimingDraft, dayEightDraft: dailyTimingDrafts[8], nextPlaybackStop, playbackPosition, routeGeometry, travelIds, travelTiming, nextMealChoice,'
    + 'start(day, ids) { state.selectedDay = day; playback = createPlayback(ids); previewPosition = null; return playback; },'
    + 'preview(value) { previewPosition = value; }, originCard() { return winterFocusCardHtml(playback.origin.id); },'
    + 'overview(group) { selectedGroup = group; renderOverview(); return host.innerHTML; },'
    + 'travel(day) { state.selectedDay = day; renderJourney(); return host.innerHTML; }})',
    { state, statuses, URLSearchParams, window: {localStorage: {getItem: key => storage[key] || null}, HOKKAIDO_TRAVEL_TOOLS: require('../travel-tools.js')}, statusFor: id => statuses[id] || 'pending',
      readLocalStorage: key => storage[key] || null, isDayTimingDraftApplicable: timingApplicable,
      navigationFor: id => ({ url: `https://maps.example/${id}` }),
      isDayOneTimingDraftApplicable: () => true, escapeHtml: value => String(value),
      getDailyTimingDraft: day => day === 8 ? runtime.dayEightDraft : null,
      getTimingDraftForStop: (day, id) => day === 1 ? runtime.dayOneTimingDraft[id] : times[id],
      host: { innerHTML: '', classList: { remove() {} }, setAttribute() {}, querySelectorAll: () => [], querySelector: selector => selector === '.journey-next-card' ? { innerHTML: '' } : null },
      workspace: { classList: { toggle() {} } }, document: { body: { classList: { toggle() {}, add() {} } } },
      switchButtons: [], refreshDayNavigation() {}, progressKey: () => 'test-trip', paintPlayback() {},
      dayFlightHtml: () => '', dayDepartureHtml: () => '', timelineHtml: ids => ids.join(','),
      mapHtml: () => '', stopHtml: id => id, focusCardHtml: () => '',
      bindDisclosures() {}, bindDayOptionButtons() {}, getDayTimingDraftHtml() { throw new Error('Trial section must not render'); },
      progress: () => ({}), groupRouteSwitchHtml: () => '' }
  );
  state.plan = runtime.buildPlan();
  return { r: runtime, state, statuses, storage };
}

test('the full overview renders ten days and all three companions for both route groups', () => {
  const { r } = setup();
  for (const group of ['A', 'B']) {
    const html = r.overview(group);
    assert.match(html, /北海道十日總覽/);
    assert.equal((html.match(/<button[^>]*class="journey-overview-card(?:\s|")/g) || []).length, 10);
    for (const pal of ['pikachu', 'piplup', 'mew']) {
      assert.equal((html.match(new RegExp(`assets/${pal}-travel-cutout\\.png`, 'g')) || []).length, 1);
    }
    assert.doesNotMatch(html, /data-companion=/);
  }
});

test('formal daily views render every day without trial blocks and keep tools collapsed', () => {
  const { r, state, storage } = setup();
  const before = JSON.stringify(state.plan);
  for (let day = 1; day <= 10; day++) {
    const html = r.travel(day);
    assert.match(html, /今天這樣走/);
    assert.doesNotMatch(html, /journey-day-timing-title|初步試排/);
    assert.match(html, /<details class="winter-route-details" id="day-route-map">/);
    assert.ok(html.indexOf('journey-timeline-section') < html.indexOf('winter-route-details'));
    assert.equal(html.includes('airport-bus-quick'), day === 10);
  }
  for (const route of ['main', 'station']) {
    storage['hokkaido-d10-route-local'] = route;
    const html = r.travel(10);
    assert.ok(html.indexOf('airport-bus-quick') < html.indexOf('travel-route-picker'));
    assert.match(html, /https:\/\/maps\.example\/hakodate-station-airport-bus/);
    assert.match(html, /17:00 截止報到/);
  }
  assert.equal(JSON.stringify(state.plan), before);
  state.plan[2] = [];
  assert.doesNotThrow(() => r.travel(2));
});

test('overview highlights the planned night views and never adds a removed destination', () => {
  const { r, state } = setup();
  const card = html => html.split('aria-label="查看 Day 3 ')[1].split('</button>')[0];
  assert.match(card(r.overview('A')), /天狗山/);
  assert.match(card(r.overview('A')), /小樽運河/);
  state.plan[3] = state.plan[3].filter(id => id !== 'otaru-tenguyama');
  assert.doesNotMatch(card(r.overview('A')), /天狗山/);
});

test('D2–D10 prepend the configured departure only to playback, retaining itinerary stops', () => {
  const { r, state } = setup(), before = JSON.stringify(state.plan);
  for (let day = 2; day <= 10; day++) {
    const ids = state.plan[day];
    const playback = r.start(day, ids);
    assert.equal(playback.origin.departure.hotel, r.dayDepartures[day].hotel);
    assert.equal(playback.origin.departure.time, day === 6 ? '09:10' : r.dayDepartures[day].time);
    assert.equal(playback.stops[0].origin, true);
    assert.deepEqual(Array.from(playback.stops.slice(1), stop => stop.id), Array.from(ids));
    assert.equal(r.nextPlaybackStop().id, ids[0]);
    assert.equal(r.playbackPosition().id, playback.origin.id);
    assert.equal(r.playbackPosition().label, '出發點');
  }
  assert.equal(JSON.stringify(state.plan), before);
});

test('the map starts at the hotel and adds its segment to the first attraction', () => {
  const { r, state } = setup();
  const playback = r.start(2, state.plan[2]);
  const geometry = r.routeGeometry(playback.stops.map(stop => stop.id));
  assert.equal(geometry.points[0].id, playback.origin.id);
  assert.equal(geometry.points[1].id, 'biei-shrine');
  assert.equal(geometry.segments.length, state.plan[2].length);
  r.preview(50);
  assert.equal(r.playbackPosition().from, 0);
  assert.equal(r.playbackPosition().to, 1);
  assert.equal(r.playbackPosition().fraction, 0.5);
  r.preview(100);
  assert.equal(r.playbackPosition().label, '第 1 站');
  assert.equal(r.playbackPosition().id, 'biei-shrine');
});

test('completed progress moves onward without treating the hotel as an unfinished stop', () => {
  const { r, state, statuses } = setup();
  r.start(2, state.plan[2]);
  statuses[state.plan[2][0]] = 'done';
  assert.equal(r.nextPlaybackStop().id, state.plan[2][1]);
  assert.equal(r.playbackPosition().id, state.plan[2][1]);
  for (const id of state.plan[2]) statuses[id] = 'done';
  assert.equal(r.nextPlaybackStop(), undefined);
  assert.equal(r.playbackPosition().id, state.plan[2].at(-1));
});

test('undecided meals are the next action at the right point, without rewinding completed visits', () => {
  const { r, state, statuses } = setup();
  state.selectedDay = 3;
  const ids = state.plan[3];
  const lunch = ids.indexOf('taisho-glass');
  const dinner = ids.indexOf('otaru-canal') + 1;
  assert.equal(r.nextMealChoice(ids, 0), undefined);
  assert.equal(r.nextMealChoice(ids, lunch).id, 'd3-lunch-choice');
  assert.equal(r.nextMealChoice([...ids.slice(0, lunch), 'otaru-new-sanko', ...ids.slice(lunch)], lunch), undefined);
  statuses['taisho-glass'] = 'done';
  assert.equal(r.nextMealChoice(ids, dinner).id, 'd3-dinner-choice');
  statuses['d3-dinner-choice'] = 'skipped';
  assert.equal(r.nextMealChoice(ids, dinner), undefined);

  state.selectedDay = 2;
  const furano = ['hinode-park', 'ningle-terrace', 'apa-sapporo-susukino-ekinishi'];
  assert.equal(r.nextMealChoice(furano, 2).id, 'd2-dinner-choice');
  assert.equal(r.nextMealChoice(['ningle-terrace', 'lawson-furano-kitanomine'], 1), undefined);
  assert.equal(r.nextMealChoice(['sunagawa-highway-oasis', 'apa-sapporo-susukino-ekinishi'], 2), undefined);
});

test('D8 travel adds the two morning stages and keeps check-in at the end of the route', () => {
  let applicable = true;
  const { r, state } = setup({}, day => day !== 8 || applicable);
  const hotel = 'lagent-hakodate-ekimae';
  const original = [...state.plan[8]];
  const projected = ['d8-luggage-drop', 'd8-car-return', ...original];
  assert.deepEqual(Array.from(r.travelIds(8)), projected);
  assert.deepEqual(Array.from(state.plan[8]), original);

  state.plan[8] = [hotel, ...original.filter(id => id !== hotel)];
  assert.deepEqual(Array.from(r.travelIds(8)), projected);
  state.selectedDay = 8;
  assert.equal(r.travelTiming(hotel).time, '20:05–20:35');

  applicable = false;
  assert.deepEqual(Array.from(r.travelIds(8)), state.plan[8]);
});

test('the departure preview shows the hotel map without completion controls', () => {
  const { r, state } = setup(), before = plain(state.plan);
  r.start(8, state.plan[8]);
  const html = r.originCard();
  assert.match(html, /洞爺湖 湖畔亭/);
  assert.match(html, /07:00/);
  assert.match(html, /google\.com\/maps\/search/);
  assert.doesNotMatch(html, /data-journey-status/);
  assert.deepEqual(plain(state.plan), before);
});

test('D1 retains the timed airport origin and empty itineraries add no departure', () => {
  const { r } = setup();
  const ids = ['new-chitose-airport', 'nippon-rentacar-new-chitose', 'premier-cabin-asahikawa', 'aeon-mall-asahikawa-ekimae', 'asahikawa-heiwa-dori'];
  const first = r.start(1, ids);
  assert.equal(first.origin, null);
  assert.equal(first.timed, true);
  assert.equal(first.winter, true);
  assert.equal(first.min, 660);
  assert.equal(first.stops[0].id, 'new-chitose-airport');
  const empty = r.start(2, []);
  assert.equal(empty.origin, null);
  assert.equal(empty.stops.length, 0);
  assert.equal(r.playbackPosition(), null);
});

test('road playback uses the selected route time after midnight and falls back when stops are reordered', () => {
  const { r } = setup({
    'goryokaku': { time: '08:50–09:45' },
    'hachimanzaka': { time: '10:55–11:25' },
    'hakodate-hachimangu': { time: '23:20–翌日00:45' }
  });
  const ids = ['goryokaku', 'hachimanzaka', 'hakodate-hachimangu'];
  const timed = r.start(9, ids);
  assert.equal(timed.timed, true);
  assert.equal(timed.min, 480);
  assert.equal(timed.max, 1485);
  assert.equal(r.playbackPosition().id, timed.origin.id);
  r.preview(timed.max);
  assert.equal(r.playbackPosition().label, '翌日 00:45');
  assert.equal(r.playbackPosition().id, ids[2]);
  assert.equal(r.start(9, ids.reverse()).timed, false);
});

test('D3 Maps omit skipped stops', () => {
  const {r, statuses} = setup();
  statuses['teine-shrine'] = 'skipped';
  const map = r.travel(3).split('class="gm-trip"')[1].split('class="journey-timeline-section"')[0];
  assert.match(map, /北海道神宮 → 堺町停車場/);
  assert.doesNotMatch(map, /手稻神社/);
});

test('D9 Maps links split at the ropeway, use actual modes and omit skipped stops', () => {
  const {r,statuses} = setup();
  const links = () => Array.from(r.travel(9).matchAll(/href="(https:\/\/www.google.com\/maps\/dir\/[^"]+)"/g), m => new URL(m[1]));
  const all = links();
  assert.equal(all.length, 9);
  assert.ok(all.every(u=>u.href.length < 2048 && u.searchParams.get('api')==='1'));
  assert.equal(all[0].searchParams.get('waypoints').split('|').length,3);
  assert.match(all[1].searchParams.get('waypoints'),/八幡宮/);
  assert.deepEqual(all.slice(2).map(u=>u.searchParams.get('travelmode')),['transit','transit','walking','walking','transit','driving','driving']);
  statuses.goryokaku = 'skipped';
  assert.equal(links().length,8);
  assert.ok(links().every(u=>!decodeURIComponent(u.href).includes('五稜郭')));
  assert.match(r.travel(8), /class="gm-trip"/);
});

test('Google Maps links cover all days within mobile limits without changing the plan', () => {
  const { r, state, storage } = setup();
  const links = day => Array.from(r.travel(day).matchAll(/<a class="gm-(\w+)" href="([^"]+)"/g),
    m => ({kind:m[1], url:new URL(m[2].replaceAll('&amp;', '&'))}));
  const before = JSON.stringify(state.plan);
  for (let day = 1; day <= 10; day++) {
    const routes = links(day);
    assert.ok(routes.some(row => row.kind === 'overview'), 'day '+day);
    for (const {kind,url} of routes) {
      assert.ok(url.href.length <= 2048);
      assert.doesNotMatch(decodeURIComponent(url.href), /undefined|null/);
      if (url.hostname === 'www.nipponrentacar.co.jp') {
        assert.equal(day, 1);
        assert.match(url.pathname, /chitoseair/);
        continue;
      }
      if (kind === 'inside') continue;
      const p = url.searchParams;
      assert.ok(p.get('origin') && p.get('destination'));
      assert.ok((p.get('waypoints') || '').split('|').length <= 3);
    }
  }
  assert.equal(JSON.stringify(state.plan), before);
  const [primary, secondary] = r.travel(3).split('<details class="gm-legs">');
  assert.match(primary, /上午自駕/);
  assert.match(primary, /晚間返程/);
  assert.match(secondary, /童話十字路 → 堺町停車場/);
  assert.doesNotMatch(primary, /class="gm-walking"/);
  state.plan[4].push('tanukikoji-shopping-street');
  assert.match(r.travel(4), /藻岩山山麓站 → 札幌 APA → 狸小路|札幌 APA → 狸小路 → 札幌 APA/);
  assert.match(r.travel(8), /還車 → 小丑漢堡/);
  storage['hokkaido-d10-route-local'] = 'station';
  const station = links(10).map(row => decodeURIComponent(row.url.href)).join(' ');
  assert.doesNotMatch(station, /元町|朝市/);
  assert.match(station, /11番/);
  assert.match(station, /国内線/);
  assert.match(station, /国際線/);
});

test('D5 exposes Maruyama transit back to APA above the foldout and after the itinerary', () => {
  const { r, statuses } = setup();
  for (const origin of ['マルヤマクラス','焼肉徳寿']) {
    const html = r.travel(5);
    const top = html.split('class="gm-legs"')[0];
    const route = top.match(/href="([^"]+)" data-mode="transit"[^>]*><span>回飯店/)[1];
    const params = new URL(route.replaceAll('&amp;', '&')).searchParams;
    assert.ok(params.get('origin').includes(origin));
    assert.equal(params.get('destination'), '43.054532,141.3482541');
    assert.equal(params.get('travelmode'), 'transit');
    assert.ok(html.indexOf('gm-return') > html.indexOf('journey-timeline-section'));
    assert.ok(html.split('gm-return')[1].includes(route));
    statuses['maruyama-class'] = 'skipped';
  }
  statuses['tokuju-n-place'] = 'skipped';
  assert.doesNotMatch(r.travel(5), /gm-return|<span>回飯店/);
  assert.doesNotMatch(r.travel(6), /gm-return/);
});
