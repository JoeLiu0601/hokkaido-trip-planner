const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');

const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const section = (start, end) => app.slice(app.indexOf(start), app.indexOf(end));
const runtime = vm.runInNewContext(
  app.slice(0, app.indexOf('const flights ='))
  + section('const dayThreeDinnerIds =', 'const dayFourOptionalStopIds =')
  + section('const dayTenBusTarget =', 'const daySummaries =')
  + section('const dayOneTimingDraft =', 'const dayOneTimedStopIds =')
  + section('const dayNineTimingDraft =', 'const dayNineTimedStopIds =')
  + section('const accommodations =', 'const storageKey =')
  + section('function getMapUrl(', 'function isDayOneTimingDraftApplicable(')
  + section('function getDrivingPlaceQuery(', 'const hakodateTransitLegs =')
  + section('const hakodateTransitLegs =', 'function normalizeSyncCode(')
  + section('function getAccommodationMapUrl(', 'function getDayFiveReturnUrl()')
  + section('function getDayFiveReturnUrl()', 'function dayDepartureHtml(')
  + '\nfunction spotById(id) { return spots.find(spot => spot.id === id); }'
  + '\n({ state, spotById, accommodations, getAccommodationMapUrl, getMapUrl, getStopNavigation, getDrivingRouteUrlForStop, getDayFiveReturnUrl, getDriveInfoForStop, getDaySixTransport, getStopTransport, daySixStepUrl });',
  { state: { plan: {} } }
);

const cases = [
  ['D1 airport before pickup', 1, ['new-chitose-airport'], ''],
  ['D1 rental shuttle', 1, ['new-chitose-airport', 'nippon-rentacar-new-chitose'], ''],
  ['D1 hotel without a pickup', 1, ['premier-cabin-asahikawa'], ''],
  ['D1 hotel after pickup', 1, ['nippon-rentacar-new-chitose', 'premier-cabin-asahikawa'], 'driving'],
  ['D1 shopping on foot', 1, ['premier-cabin-asahikawa', 'aeon-mall-asahikawa-ekimae'], 'walking'],
  ['D2 hotel to Biei', 2, ['biei-shrine'], 'driving'],
  ['D2 retired previous stop does not block live navigation', 2, ['furano-field', 'biei-shrine'], 'driving'],
  ['D7 Yotei scenery has no confirmed driving destination', 7, ['yotei-mountain'], ''],
  ['D2 APA to Odori on foot', 2, ['apa-sapporo-susukino-ekinishi', 'sapporo-odori'], 'walking'],
  ['D2 church is not a walk from APA', 2, ['apa-sapporo-susukino-ekinishi', 'miyanomori-frances-church'], 'driving'],
  ['D3 shrine by car', 3, ['hokkaido-shrine'], 'driving'],
  ['D3 Otaru shops on foot', 3, ['taisho-glass', 'otaru-meruhen-crossing'], 'walking'],
  ['D3 canal to ISO on foot', 3, ['otaru-canal', 'otaru-iso'], 'walking'],
  ['D3 canal to Waraku on foot', 3, ['otaru-canal', 'otaru-waraku-sushi'], 'walking'],
  ['D4 onsen street on foot', 4, ['noboribetsu-valley', 'noboribetsu-onsen-street'], 'walking'],
  ['D5 park from APA by subway', 5, ['nakajima-park'], 'transit'],
  ['D5 unagi on foot', 5, ['nakajima-park', 'unagi-nakajima'], 'walking'],
  ['D5 COCONO after the shared ride uses a walking destination', 5, ['shiroi-koibito-park', 'cocono-susukino'], 'walking'],
  ['D6 COCONO after underground shops is on foot', 6, ['3coins-pole-town', 'cocono-susukino'], 'walking'],
  ['D6 a reordered COCONO after the museum requires transit', 6, ['sapporo-beer-museum', 'cocono-susukino'], 'transit'],
  ['D5 park meeting reached by transit before the shared ride', 5, ['unagi-nakajima', 'shiroi-koibito-park'], 'transit'],
  ['D5 ropeway by transit without a car', 5, ['unagi-nakajima', 'moiwa-yama'], 'transit'],
  ['D5 ropeway first by transit', 5, ['moiwa-yama'], 'transit'],
  ['D5 reordered park is not an assumed walk from ropeway', 5, ['moiwa-yama', 'nakajima-park'], 'transit'],
  ['D6 museum from hotel by transit', 6, ['sapporo-beer-museum'], 'transit'],
  ['D6 adjacent mall on foot', 6, ['sapporo-beer-museum', 'ario-sapporo'], 'walking'],
  ['D6 Ario to Toriton on foot', 6, ['ario-sapporo', 'toriton-kita8'], 'walking'],
  ['D6 Ario Rokkatei to Toriton on foot', 6, ['ario-sapporo', 'rokkatei-ario-sapporo', 'toriton-kita8'], 'walking'],
  ['D6 Toriton to underground shops by transit', 6, ['toriton-kita8', 'kinotoya-bake-pole-town'], 'transit'],
  ['D6 underground shops on foot', 6, ['kinotoya-bake-pole-town', '3coins-pole-town'], 'walking'],
  ['D6 underground street to Tanukikoji on foot', 6, ['3coins-pole-town', 'tanukikoji-shopping-street'], 'walking'],
  ['D6 Tanukikoji to Donki on foot', 6, ['tanukikoji-shopping-street', 'donki-tanukikoji'], 'walking'],
  ['D6 nearby ramen on foot', 6, ['3coins-pole-town', 'ramen-haruka'], 'walking'],
  ['D6 reordered shop after museum by transit', 6, ['sapporo-beer-museum', '3coins-pole-town'], 'transit'],
  ['D7 lake region has no confirmed parking destination', 7, ['toyako-lake'], ''],
  ['D8 Toya to Hakodate before return', 8, ['lagent-hakodate-ekimae'], 'driving'],
  ['D8 park after returning car', 8, ['lagent-hakodate-ekimae', 'goryokaku'], 'transit'],
  ['D8 tower on foot', 8, ['goryokaku', 'goryokaku-tower'], 'walking'],
  ['D8 burger on foot', 8, ['goryokaku-tower', 'lucky-pierrot-goryokaku'], 'walking'],
  ['D8 station burger after luggage and car return on foot', 8, ['lagent-hakodate-ekimae', 'lucky-pierrot-hakodate-station'], 'walking'],
  ['D8 station burger to tower by transit', 8, ['lucky-pierrot-hakodate-station', 'goryokaku-tower'], 'transit'],
  ['D8 tower to Shunka on foot', 8, ['goryokaku-tower', 'hakodate-shunka-sushi'], 'walking'],
  ['D8 Shunka back to hotel by transit', 8, ['hakodate-shunka-sushi', 'lagent-hakodate-ekimae'], 'transit'],
  ['D8 later hotel visit is not another drive', 8, ['goryokaku', 'lagent-hakodate-ekimae'], 'transit'],
  ['D9 Hachimanzaka by transit', 9, ['hachimanzaka'], 'transit'],
  ['D9 bay walk', 9, ['hachimanzaka', 'kanemori-warehouse'], 'walking'],
  ['D9 ropeway base on foot', 9, ['kanemori-warehouse', 'hakodate-mt'], 'walking'],
  ['D9 midnight shrine is a taxi destination map', 9, ['hakodate-mt', 'hakodate-hachimangu'], ''],
  ['D10 morning market on foot', 10, ['morning-market'], 'walking'],
  ['D10 walk to bus boarding point', 10, ['motomachi', 'hakodate-station-airport-bus'], 'walking'],
  ['D10 airport by transit', 10, ['hakodate-station-airport-bus', 'hakodate-airport'], 'transit']
];

for (const [name, day, stops, mode] of cases) {
  test(name, () => {
    runtime.state.plan[day] = stops;
    const index = stops.length - 1;
    const nav = runtime.getStopNavigation(day, index, runtime.spotById(stops[index]));
    const url = new URL(nav.url);
    assert.equal(nav.mode, mode);
    assert.equal(url.searchParams.has('origin'), false, 'primary action must not lock the user to a planned origin');
    if (stops[index] === 'nippon-rentacar-new-chitose') {
      assert.match(nav.note, /國內線 1F.*到着口3/);
      assert.equal(url.href, 'https://www.nipponrentacar.co.jp/shop/area/hokkaido/chitoseair.html');
      return;
    }
    if (!mode) {
      assert.equal(nav.label, '搜尋地點');
      assert.match(url.pathname, /\/search\//);
      return;
    }
    assert.equal(url.searchParams.get('travelmode'), mode);
    assert.equal(url.searchParams.get('dir_action'), mode === 'transit' ? null : 'navigate');
    assert.ok(url.searchParams.get('destination'));
    if (stops[index] === 'hakodate-mt') assert.match(url.searchParams.get('destination'), /山麓駅/);
    if (stops[index] === 'moiwa-yama') assert.match(url.searchParams.get('destination'), /山麓駅/);
    if (day === 5 || day === 6) assert.equal(runtime.getDrivingRouteUrlForStop(day, index, stops[index]), '');
  });
}

test('D5 Pokemon stays in Daimaru and the onward subway goes through Odori', () => {
  runtime.state.plan[5] = ['unagi-nakajima', 'daimaru-sapporo', 'pokemon-center-sapporo', 'shiroi-koibito-park'];
  const nav = runtime.getStopNavigation(5, 2, runtime.spotById('pokemon-center-sapporo'));
  assert.equal(nav.mode, '');
  assert.match(nav.label, /同棟.*8F/);
  assert.match(runtime.getDriveInfoForStop(5, 1, 'daimaru-sapporo'), /中島公園.*麻生.*さっぽろ/);
  assert.match(runtime.getDriveInfoForStop(5, 3, 'shiroi-koibito-park'), /真駒内.*大通.*宮の沢/);
  runtime.state.plan[5].splice(3, 0, 'stellar-place');
  assert.equal(runtime.getStopNavigation(5, 3, runtime.spotById('stellar-place')).mode, 'walking');
});

test('D5 transit cards link to each boarding station along the planned route', () => {
  const stops = ['nakajima-park', 'unagi-nakajima', 'daimaru-sapporo', 'pokemon-center-sapporo', 'stellar-place', 'shiroi-koibito-park'];
  runtime.state.plan[5] = stops;
  for (const [index, station] of [[0, /すすきの駅 4番出入口/], [2, /中島公園駅/], [5, /さっぽろ駅/]]) {
    const nav = runtime.getStopNavigation(5, index, runtime.spotById(stops[index]));
    const boarding = new URL(nav.boardingUrl);
    assert.match(boarding.searchParams.get('destination'), station);
    assert.equal(boarding.searchParams.get('travelmode'), 'walking');
    assert.equal(boarding.searchParams.has('origin'), false);
  }
  assert.match(runtime.getDriveInfoForStop(5, 0, stops[0]), /真駒内.*1 站.*1 號出口/);
  assert.match(runtime.getDriveInfoForStop(5, 5, stops[5]), /大通.*東西線.*宮の沢.*5 號出口.*Welcome Gate/);
  runtime.state.plan[5] = ['moiwa-yama', 'nakajima-park'];
  assert.equal(runtime.getStopNavigation(5, 1, runtime.spotById('nakajima-park')).boardingUrl, '');
});

test('planned route keeps hotel origin only in secondary preview', () => {
  runtime.state.plan[8] = ['lagent-hakodate-ekimae'];
  const url = new URL(runtime.getDrivingRouteUrlForStop(8, 0, 'lagent-hakodate-ekimae'));
  assert.match(url.searchParams.get('origin'), /Toya Kohan Tei/);
  assert.equal(url.searchParams.get('dir_action'), null);
  runtime.state.plan[5] = ['unagi-nakajima', 'moiwa-yama'];
  assert.equal(runtime.getDrivingRouteUrlForStop(5, 1, 'moiwa-yama'), '');
});

test('D5 evening street links to the return platform and after-dinner walk', () => {
  runtime.state.plan[5] = ['shiroi-koibito-park','tanukikoji-shopping-street'];
  const nav = runtime.getStopNavigation(5,1,runtime.spotById('tanukikoji-shopping-street'));
  assert.equal(new URL(nav.url).searchParams.get('travelmode'),'walking');
  assert.match(nav.label,/晚餐後/);
  assert.match(runtime.getStopTransport(5, 1, 'tanukikoji-shopping-street').steps[1].text, /新さっぽろ.*大通.*真駒内/);
  const home = new URL(nav.beforeUrl);
  assert.equal(home.searchParams.get('travelmode'),'walking');
  assert.match(home.searchParams.get('destination'),/宮の沢駅 5番出入口/);
  assert.equal(home.searchParams.has('origin'),false);
});

test('unplaced library or meal options do not claim a transport mode', () => {
  runtime.state.plan[2] = ['biei-shrine'];
  const nav = runtime.getStopNavigation(2, -1, runtime.spotById('unagi-nakajima'));
  assert.equal(nav.label, '搜尋地點');
  assert.equal(nav.mode, '');
});

test('D5 park guide covers the outbound and return subway transfers', () => {
  runtime.state.plan[5] = ['unagi-nakajima', 'shiroi-koibito-park'];
  const guide = runtime.getStopTransport(5, 1, 'shiroi-koibito-park');
  assert.match(guide.steps[2].text, /大通.*東西線.*宮の沢/);
  assert.match(guide.steps[4].destination, /宮の沢駅 5番出入口/);
  assert.match(guide.steps[5].text, /新さっぽろ.*大通.*真駒内.*薄野.*4 號出口/);
});

test('D5 uses Kita-12-jo to visit Hokudai and go directly to the park', () => {
  runtime.state.plan[5] = ['unagi-nakajima','hokkaido-university','shiroi-koibito-park'];
  const campus = runtime.getStopTransport(5,1,'hokkaido-university');
  assert.match(campus.steps[1].text,/麻生.*4 站.*北12条/);
  assert.match(campus.steps[2].destination,/北海道大学 北13条門/);
  const park = runtime.getStopTransport(5,2,'shiroi-koibito-park');
  assert.match(park.boarding.destination,/北12条駅/);
  assert.match(park.steps[1].text,/真駒内.*2 站.*大通/);
});

test('D5 Maruyama dinner is direct from the park, followed by same-building shopping and the subway home', () => {
  runtime.state.plan[5]=['hokkaido-university','shiroi-koibito-park','tokuju-n-place','maruyama-class'];
  const park=runtime.getStopTransport(5,1,'shiroi-koibito-park');
  assert.match(park.steps[0].text,/14:15/);
  const dinner=runtime.getStopTransport(5,2,'tokuju-n-place');
  assert.match(dinner.steps[1].text,/5 站直達円山公園/);
  assert.match(dinner.steps[2].text,/6 號出口.*17:30/);
  assert.equal(runtime.getStopNavigation(5,3,runtime.spotById('maruyama-class')).mode,'');
  assert.match(runtime.getStopTransport(5,3,'maruyama-class').steps.map(step=>step.text).join(' '),/新さっぽろ.*大通.*真駒内.*薄野.*APA/);
});

test('D6 bus from Toriton has boarding, route and walking fallback', () => {
  runtime.state.plan[6]=['toriton-kita8','sapporo-beer-museum'];
  const guide=runtime.getStopTransport(6,1,'sapporo-beer-museum');
  assert.match(guide.summary,/12:09.*東63.*12:12/);
  assert.match(guide.steps[1].origin,/北8条東5丁目/);
  assert.match(guide.steps[1].destination,/アリオ札幌/);
  assert.match(guide.steps[2].text,/20–25/);
  const nav=runtime.getStopNavigation(6,1,runtime.spotById('sapporo-beer-museum'));
  assert.equal(nav.mode,'transit');
  assert.match(decodeURIComponent(nav.boardingUrl),/北8条東5丁目/);
});

test('D5 takes the subway back to Susukino and walks to Totori', () => {
  runtime.state.plan[5] = ['hokkaido-university','shiroi-koibito-park','totori-honten','tanukikoji-shopping-street'];
  const park = runtime.getStopTransport(5,1,'shiroi-koibito-park');
  assert.match(park.steps.at(-1).text,/真駒内.*薄野 N08/);
  const dinner = runtime.getStopTransport(5,2,'totori-honten');
  assert.match(dinner.boarding.destination,/宮の沢駅 5番出入口/);
  assert.match(dinner.steps.at(-1).text,/APA.*步行.*尚未訂位/);
  assert.match(dinner.steps.at(-1).destination,/トトリ 本店.*南5条西7丁目/);
  const shopping = runtime.getStopNavigation(5,3,runtime.spotById('tanukikoji-shopping-street'));
  assert.match(shopping.note,/トトリ.*步行.*狸小路西側/);
  runtime.state.plan[5][2] = 'tamura-odori-bisse';
  const toTamura = runtime.getStopTransport(5, 2, 'tamura-odori-bisse');
  assert.match(toTamura.steps[1].text, /新さっぽろ.*8 站.*大通 T09/);
  assert.match(toTamura.steps.at(-1).destination, /田村.*4階/);
  assert.doesNotMatch(toTamura.steps.map(step => step.text).join(' '), /南北線|薄野/);
  assert.match(runtime.getStopTransport(5, 1, 'shiroi-koibito-park').steps.at(-1).text, /地下通道.*4F/);
  runtime.state.plan[5][2] = 'gourmands-ito';
  const toIto = runtime.getStopTransport(5, 2, 'gourmands-ito');
  assert.match(toIto.steps[1].text, /新さっぽろ.*8 站.*大通 T09/);
  assert.match(toIto.steps.at(-1).text, /Pole Town.*狸小路出口/);
  assert.match(toIto.steps.at(-1).destination, /グルマンズいとう.*克美ビル/);
});

test('D6 station shopping keeps the first and onward subway routes distinct', () => {
  runtime.state.plan[6] = ['daimaru-sapporo','pokemon-center-sapporo','stellar-place','sapporo-beer-museum'];
  assert.match(runtime.getStopTransport(6,0,'daimaru-sapporo').boarding.destination,/すすきの駅 4番/);
  assert.match(runtime.getStopNavigation(6,1,runtime.spotById('pokemon-center-sapporo')).label,/8F/);
  const toMuseum = runtime.getStopTransport(6,3,'sapporo-beer-museum');
  assert.match(toMuseum.steps[1].text,/栄町.*2 站.*東区役所前/);
  assert.match(toMuseum.boarding.destination,/さっぽろ駅 東豊線/);
});

test('D6 Pole Town keeps the subway departure and continues on foot to KINOTOYA', () => {
  runtime.state.plan[6] = ['toriton-kita8', 'sapporo-pole-town', 'kinotoya-bake-pole-town'];
  const toPoleTown = runtime.getStopTransport(6, 1, 'sapporo-pole-town');
  assert.match(toPoleTown.summary, /東区役所前.*大通/);
  assert.match(toPoleTown.steps[1].text, /福住.*15:57.*16:05/);
  assert.equal(toPoleTown.steps[2].mapOnly, true);
  assert.match(toPoleTown.steps[2].destination, /ポールタウン 大通駅/);
  assert.equal(runtime.getStopNavigation(6, 2, runtime.spotById('kinotoya-bake-pole-town')).mode, 'walking');
  assert.match(runtime.getStopTransport(6, 2, 'kinotoya-bake-pole-town').summary, /Pole Town.*KINOTOYA/);
});

test('D6 return route follows Toriton only when it is the previous stop', () => {
  runtime.state.plan[6] = ['toriton-kita8', 'kinotoya-bake-pole-town'];
  const text = runtime.getDriveInfoForStop(6, 1, 'kinotoya-bake-pole-town');
  assert.match(text, /東区役所前.*東豐線.*福住.*大通/);
  runtime.state.plan[6] = ['ario-sapporo', 'kinotoya-bake-pole-town'];
  assert.doesNotMatch(runtime.getDriveInfoForStop(6, 1, 'kinotoya-bake-pole-town'), /Toriton 用餐後/);
});

test('D6 transit guides navigate to boarding, the train leg and the final walk separately', () => {
  const before = JSON.stringify(runtime.state.plan);
  const legs = [
    { stops: ['sapporo-beer-museum'], from: /豊水すすきの/, to: /東区役所前/, direction: /往栄町/, exit: /4 號出口/, time: '29' },
    { stops: ['toriton-kita8', 'kinotoya-bake-pole-town'], from: /東区役所前/, to: /大通/, direction: /往福住/, exit: /Pole Town/, time: '57' }
  ];
  for (const leg of legs) {
    runtime.state.plan[6] = leg.stops;
    const index = leg.stops.length - 1;
    const guide = runtime.getDaySixTransport(6, index, leg.stops[index]);
    assert.match(guide.summary, leg.direction);
    assert.match(guide.steps[2].text, leg.exit);
    assert.ok(guide.timetable[0][1].includes(leg.time));
    const train = new URL(runtime.daySixStepUrl(guide.steps[1]));
    assert.equal(train.searchParams.get('travelmode'), 'transit');
    assert.match(train.searchParams.get('origin'), leg.from);
    assert.match(train.searchParams.get('destination'), leg.to);
    const nav = runtime.getStopNavigation(6, index, runtime.spotById(leg.stops[index]));
    const boarding = new URL(nav.boardingUrl);
    assert.match(boarding.searchParams.get('destination'), leg.from);
    assert.equal(boarding.searchParams.get('travelmode'), 'walking');
    assert.equal(boarding.searchParams.has('origin'), false);
    assert.equal(new URL(runtime.daySixStepUrl(guide.steps[2])).searchParams.has('origin'), false);
    const plan = JSON.stringify(runtime.state.plan);
    runtime.getDaySixTransport(6, index, leg.stops[index]);
    assert.equal(JSON.stringify(runtime.state.plan), plan, 'guidance must not edit the plan');
  }
  runtime.state.plan = JSON.parse(before);
});

test('D6 does not attach original transit instructions after reordering or on another day', () => {
  runtime.state.plan[6] = ['ario-sapporo', 'sapporo-beer-museum', 'kinotoya-bake-pole-town'];
  assert.equal(runtime.getDaySixTransport(6, 1, 'sapporo-beer-museum'), null);
  assert.equal(runtime.getDaySixTransport(6, 2, 'kinotoya-bake-pole-town'), null);
  assert.equal(runtime.getDaySixTransport(6, -1, 'sapporo-beer-museum'), null);
  runtime.state.plan[5] = ['sapporo-beer-museum'];
  assert.equal(runtime.getDaySixTransport(5, 0, 'sapporo-beer-museum'), null);
});

test('D6 hotel return is offered after dinner only when dinner is the final stop', () => {
  runtime.state.plan[6] = ['3coins-pole-town', 'ramen-haruka'];
  assert.equal(runtime.getDaySixTransport(6, 1, 'ramen-haruka').steps.length, 2);
  const url = new URL(runtime.daySixStepUrl(runtime.getDaySixTransport(6, 1, 'ramen-haruka').steps[1]));
  assert.equal(url.searchParams.get('destination'), '43.054532,141.3482541');
  assert.equal(url.searchParams.get('travelmode'), 'walking');
  runtime.state.plan[6].push('donki-tanukikoji');
  assert.equal(runtime.getDaySixTransport(6, 1, 'ramen-haruka').steps.length, 1);
});

test('travel view prioritizes the boarding walk without changing other days navigation', () => {
  const journey = fs.readFileSync(path.join(__dirname, '..', 'journey.js'), 'utf8');
  const body = journey.slice(journey.indexOf('  function navigationFor('), journey.indexOf('  function companionGroupTransform('));
  let nakajimaStatus = 'pending';
  const navFor = vm.runInNewContext(body + '\n navigationFor;', { ...runtime, stationRouteActive: () => false, statusFor: () => nakajimaStatus });
  runtime.state.selectedDay = 5;
  runtime.state.plan[5] = ['nakajima-park', 'unagi-nakajima'];
  const initialPlan = JSON.stringify(runtime.state.plan[5]);
  assert.match(navFor('unagi-nakajima').label, /步行導航/);
  nakajimaStatus = 'skipped';
  assert.match(navFor('unagi-nakajima').label, /走到薄野站 4 號入口/);
  assert.match(new URL(navFor('unagi-nakajima').url).searchParams.get('destination'), /すすきの駅 4番出入口/);
  assert.equal(JSON.stringify(runtime.state.plan[5]), initialPlan);
  runtime.state.plan[5] = ['moiwa-yama', 'nakajima-park', 'unagi-nakajima'];
  assert.match(navFor('unagi-nakajima').label, /步行導航/);
  runtime.state.selectedDay = 6;
  runtime.state.plan[6] = ['sapporo-beer-museum'];
  assert.match(navFor('sapporo-beer-museum').label, /走到豊水すすきの/);
  assert.equal(new URL(navFor('sapporo-beer-museum').url).searchParams.get('travelmode'), 'walking');
  runtime.state.selectedDay = 3;
  runtime.state.plan[3] = ['hokkaido-shrine'];
  assert.equal(new URL(navFor('hokkaido-shrine').url).searchParams.get('travelmode'), 'driving');
});

test('D8 travel navigation uses the station if the optional park was skipped, and takes the tram back after dinner', () => {
  const journey = fs.readFileSync(path.join(__dirname, '..', 'journey.js'), 'utf8');
  const body = journey.slice(journey.indexOf('  function navigationFor('), journey.indexOf('  function companionGroupTransform('));
  let parkStatus = 'pending';
  const navFor = vm.runInNewContext(body + '\n navigationFor;', {
    ...runtime,
    dayEightHotelId: 'lagent-hakodate-ekimae',
    isDayTimingDraftApplicable: day => day === 8,
    statusFor: () => parkStatus
  });
  runtime.state.selectedDay = 8;
  runtime.state.plan[8] = ['lagent-hakodate-ekimae', 'lucky-pierrot-hakodate-station', 'goryokaku', 'goryokaku-tower', 'hakodate-shunka-sushi'];
  const destinationFor = id => new URL(navFor(id).url).searchParams.get('destination');
  assert.match(destinationFor('goryokaku-tower'), /函館駅前停留場/);
  parkStatus = 'skipped';
  assert.match(destinationFor('goryokaku-tower'), /函館駅前停留場/);
  parkStatus = 'done';
  assert.match(destinationFor('goryokaku-tower'), /五稜郭タワー/);
  assert.match(destinationFor('lagent-hakodate-ekimae'), /五稜郭公園前停留場/);
  assert.equal(navFor('lagent-hakodate-ekimae').showPlannedRoute, false);
});

test('D9 and D10 tram guides retain the line directions and the airport bus link', () => {
  runtime.state.plan[9] = ['goryokaku', 'hachimanzaka'];
  assert.match(runtime.getStopTransport(9, 0, 'goryokaku').steps[1].text, /湯の川.*五稜郭公園前/);
  assert.match(runtime.getStopTransport(9, 1, 'hachimanzaka').boarding.destination, /五稜郭公園前/);
  assert.match(runtime.getStopTransport(9, 1, 'hachimanzaka').steps[1].text, /5 系統.*末広町/);
  runtime.state.plan[9] = ['hachimanzaka', 'kanemori-warehouse', 'hakodate-mt'];
  const hachimanzaka = runtime.getStopTransport(9, 0, 'hachimanzaka');
  assert.match(hachimanzaka.steps[1].text, /搭 5 系統.*函館どつく前.*末広町/);
  const ropeway = runtime.getStopTransport(9, 2, 'hakodate-mt');
  assert.match(ropeway.steps[0].text, /17:30.*19:00/);
  assert.match(ropeway.steps[2].text, /湯の川/);
  runtime.state.plan[10] = ['morning-market', 'motomachi', 'hakodate-station-airport-bus'];
  runtime.state.plan[9].push('hakodate-hachimangu');
  const taxi = runtime.getStopTransport(9, 3, 'hakodate-hachimangu');
  assert.match(taxi.steps[1].destination, /谷地頭町2-5/);
  assert.match(taxi.steps[2].destination, /若松町12-8/);
  assert.match(runtime.getStopTransport(10, 1, 'motomachi').steps[0].destination, /若松町12-8/);
  const stationReturn = runtime.getStopTransport(10, 2, 'hakodate-station-airport-bus');
  assert.match(stationReturn.steps[2].text, /取齊行李/);
  assert.match(stationReturn.steps[3].destination, /11番のりば/);
  const bus = runtime.getStopNavigation(10, 2, runtime.spotById('hakodate-station-airport-bus'));
  assert.match(new URL(bus.url).searchParams.get('destination'), /11番のりば/);
});

test('D6 COCONO drive information renders for both nearby walking and reordered transit', () => {
  runtime.state.plan[6] = ['3coins-pole-town', 'cocono-susukino'];
  assert.match(runtime.getDriveInfoForStop(6, 1, 'cocono-susukino'), /すすきの站5號出口/);
  runtime.state.plan[6] = ['sapporo-beer-museum', 'cocono-susukino'];
  assert.match(runtime.getDriveInfoForStop(6, 1, 'cocono-susukino'), /依目前位置搭地鐵/);
});

test('a manually added D5 night visit shows public transport', () => {
  runtime.state.plan[5] = ['unagi-nakajima', 'moiwa-yama'];
  assert.match(runtime.getDriveInfoForStop(5, 1, 'moiwa-yama'), /資生館小学校前.*ロープウェイ入口.*接駁.*依當日清單安排.*回程依市電與接駁末班安排/);
});

test('D6 late shrine uses an exact taxi destination without promising a late bus', () => {
  runtime.state.plan[6] = ['ramen-haruka', 'sapporo-fushimi-inari'];
  const nav = runtime.getStopNavigation(6, 1, runtime.spotById('sapporo-fushimi-inari'));
  assert.equal(nav.mode, '');
  assert.equal(nav.label, '計程車目的地');
  assert.match(new URL(nav.url).searchParams.get('query'), /伏見2丁目2-17/);
  assert.match(runtime.getDriveInfoForStop(6, 1, 'sapporo-fushimi-inari'), /晚餐後天黑.*計程車.*各留45分鐘/);
});

test('Hakodate tram branches and station return are explicit', () => {
  runtime.state.plan[9] = ['hachimanzaka'];
  assert.match(runtime.getDriveInfoForStop(9, 0, 'hachimanzaka'), /5 系統.*函館どつく前.*末廣町.*2 系統.*不經/);
  runtime.state.plan[8] = ['lagent-hakodate-ekimae', 'goryokaku'];
  assert.match(runtime.getDriveInfoForStop(8, 1, 'goryokaku'), /函館站前門市.*函館駅前.*2 或 5.*湯の川.*五稜郭公園前/);
  runtime.state.plan[8] = ['lucky-pierrot-goryokaku', 'lagent-hakodate-ekimae'];
  assert.match(runtime.getDriveInfoForStop(8, 1, 'lagent-hakodate-ekimae'), /2 系統.*谷地頭.*5 系統.*函館どつく前.*函館駅前/);
});

test('APA hotel maps, arrival and departure use the official pin', () => {
  const pin = '43.054532,141.3482541';
  const spot = runtime.spotById('apa-sapporo-susukino-ekinishi');
  const param = (url,key) => new URL(url).searchParams.get(key);
  assert.equal(param(runtime.getAccommodationMapUrl(runtime.accommodations[1]),'query'), pin);
  assert.equal(param(runtime.getMapUrl(spot),'query'), pin);
  runtime.state.plan[2] = ['ningle-terrace',spot.id];
  assert.equal(param(runtime.getStopNavigation(2,1,spot).url,'destination'),pin);
  for(const [day,id] of [[3,'hokkaido-shrine'],[4,'noboribetsu-valley'],[7,'makkari-village']]) {
    runtime.state.plan[day] = [id];
    assert.equal(param(runtime.getDrivingRouteUrlForStop(day,0,id),'origin'),pin);
  }
});
