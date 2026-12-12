const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const timing = fs.readFileSync(path.join(__dirname, '..', 'timing-drafts.js'), 'utf8');
const current = ['hokkaido-shrine', 'teine-shrine', 'wakadori-naruto-honten', 'otaru-inari-shrine', 'taisho-glass', 'otaru-meruhen-crossing', 'otaru-gunjo-sui', 'otaru-tenguyama', 'otaru-canal', 'sandria-honten'];
function setup() {
  const state = {plan: {3: [...current], 4: ['moiwa-yama'], 6: ['sapporo-fushimi-inari']}};
  const code = timing + '\n' + app.slice(0, app.indexOf('const state ='))
    + app.slice(app.indexOf('function getDailyTimingDraft('), app.indexOf('function timingDraftHtml('))
    + '\n({buildPlan,getDailyTimingDraft,isDailyTimingDraftApplicable,getTimingDraftForStop})';
  const api = vm.runInNewContext(code, {state, window: {}});
  return {state, api};
}

test('current D3 receives sequential estimates through breakfast shopping without changing the plan', () => {
  const {state, api} = setup(), before = JSON.stringify(state.plan);
  assert.equal(api.isDailyTimingDraftApplicable(3), true);
  assert.equal(api.getTimingDraftForStop(3, 'hokkaido-shrine').time, '08:00–10:00');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-gunjo-sui').time, '15:30–16:30');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-tenguyama').time, '17:05–18:35');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-canal').time, '19:10–19:35');
  assert.equal(api.getTimingDraftForStop(3, 'sandria-honten').time, '22:30–22:55');
  const draft = api.getDailyTimingDraft(3);
  assert.ok(!draft.rows.some(row => row[3]?.includes('sapporo-fushimi-inari')));
  assert.ok(!draft.rows.some(row => row[3]?.includes('letao-otaru-honten')));
  let previous = 0;
  for (const row of draft.rows) {
    const [start, end] = row[0].split('–').map(time => time.split(':').map(Number)).map(([h,m]) => h*60+m);
    assert.ok(start >= previous && end >= start);
    previous = end;
  }
  assert.equal(JSON.stringify(state.plan), before);
  state.plan[3].splice(2, 1);
  assert.equal(api.isDailyTimingDraftApplicable(3), true);
  assert.ok(api.getDailyTimingDraft(3).rows.some(row => row[0] === '11:40–12:40' && row[1] === '小樽午餐（店家待選）'));
  assert.equal(api.getTimingDraftForStop(3, 'wakadori-naruto-honten'), null);
});

test('a saved D3 with Fushimi still preserves its original timing', () => {
  const {state, api} = setup();
  state.plan[3] = [...current];
  state.plan[3].splice(1, 0, 'sapporo-fushimi-inari');
  state.plan[3].splice(state.plan[3].indexOf('otaru-meruhen-crossing'), 0, 'letao-otaru-honten');
  assert.equal(api.getTimingDraftForStop(3, 'sapporo-fushimi-inari').time, '10:10–10:30');
  assert.equal(api.getTimingDraftForStop(3, 'teine-shrine').time, '11:15–11:35');
  assert.equal(api.getTimingDraftForStop(3, 'letao-otaru-honten').time, '14:40–14:55');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-gunjo-sui').time, '15:30–16:30');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-tenguyama').time, '17:05–18:35');
});

test('latest D3 uses the released shrine time for a timed Chiikawa stop', () => {
  const {state, api} = setup();
  state.plan = api.buildPlan();
  assert.equal(api.isDailyTimingDraftApplicable(3), true);
  const draft = api.getDailyTimingDraft(3);
  assert.ok(!draft.rows.some(row => row[3]?.some(id => ['sapporo-fushimi-inari', 'otaru-inari-shrine'].includes(id))));
  const shrine = 'otaru-inari-shrine';
  assert.equal(state.plan[3].filter(id => id === shrine).length, 1);
  assert.ok(draft.optionalIds.includes(shrine));
  assert.equal(api.getTimingDraftForStop(3, shrine).optional, true);
  assert.doesNotMatch(draft.route, /小樽稻荷/);
  state.plan[3] = state.plan[3].filter(id => id !== shrine);
  assert.deepEqual(api.getDailyTimingDraft(3).rows, draft.rows);
  assert.equal(api.getTimingDraftForStop(3, shrine), null);
  assert.equal(api.getTimingDraftForStop(3, 'otaru-chiikawa').time, '13:20–14:05');
  assert.match(api.getTimingDraftForStop(3, 'otaru-chiikawa').note, /12\/24 日本 20:00.*兩店各需一人一張/);
  assert.equal(api.getTimingDraftForStop(3, 'letao-otaru-honten').time, '14:05–14:35');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-tenguyama').time, '17:05–18:35');
  assert.equal(api.getTimingDraftForStop(3, 'otaru-canal').time, '19:10–19:35');
});

test('D3 retains one dinner estimate after the canal and rejects two dinner stops', () => {
  const {state, api} = setup();
  const dinnerIndex = current.indexOf('otaru-canal') + 1;
  for (const dinner of ['otaru-iso', 'otaru-waraku-sushi']) {
    state.plan[3] = [...current.slice(0, dinnerIndex), dinner, ...current.slice(dinnerIndex)];
    assert.equal(api.getTimingDraftForStop(3, dinner).time, '19:45–20:50');
  }
  state.plan[3].splice(dinnerIndex, 0, 'otaru-iso');
  assert.equal(api.isDailyTimingDraftApplicable(3), false);
});

test('current D3 supports one lunch alternative and an existing LeTAO stop, rejects stale ordering', () => {
  const {state, api} = setup();
  state.plan[3][2] = 'otaru-takeda';
  assert.equal(api.isDailyTimingDraftApplicable(3), true);
  assert.equal(api.getTimingDraftForStop(3, 'otaru-takeda').time, '11:40–12:40');
  state.plan[3].splice(5, 0, 'letao-otaru-honten');
  assert.equal(api.isDailyTimingDraftApplicable(3), true);
  assert.equal(api.getTimingDraftForStop(3, 'letao-otaru-honten').time, '14:15–14:45');
  state.plan[3].splice(3, 0, 'wakadori-naruto-honten');
  assert.equal(api.isDailyTimingDraftApplicable(3), false);
  state.plan[3] = [...current];
  [state.plan[3][6], state.plan[3][7]] = [state.plan[3][7], state.plan[3][6]];
  assert.equal(api.isDailyTimingDraftApplicable(3), false);
  assert.equal(api.getTimingDraftForStop(3, 'otaru-gunjo-sui'), null);
});
