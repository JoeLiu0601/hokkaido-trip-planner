(() => {
  "use strict";

  const host = document.getElementById("journey-view");
  const workspace = document.querySelector(".workspace");
  const switchButtons = document.querySelectorAll("[data-planner-view]");
  if (!host || !workspace) return;
  const scenes = window.HOKKAIDO_SCENES;
  const themeKey = "hokkaido-planner-theme";
  let theme = readLocalStorage(themeKey) === "light" ? "light" : "dark";
  const themeButton = document.getElementById("planner-theme-toggle");
  function applyTheme() {
    document.body.dataset.plannerTheme = theme;
    if (!themeButton) return;
    const nextTheme = theme === "dark" ? "淺色" : "深色";
    themeButton.textContent = `${theme === "dark" ? "☀" : "☾"} ${nextTheme}`;
    themeButton.setAttribute("aria-label", `切換至${nextTheme}模式`);
    themeButton.title = `目前為${theme === "dark" ? "深色" : "淺色"}，點按切換`;
  }
  applyTheme();
  themeButton?.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme();
    try { window.localStorage.setItem(themeKey, theme); } catch { /* Keep the selected theme for this visit. */ }
  });
  const hero = document.querySelector(".hero");
  const heroToggle = document.getElementById("hero-summary-toggle");
  heroToggle?.addEventListener("click", () => {
    const expanded = hero.classList.toggle("is-expanded");
    heroToggle.setAttribute("aria-expanded", String(expanded));
    heroToggle.textContent = expanded ? "收起旅程資訊 ⌃" : "旅程資訊 ⌄";
  });

  const companions = [
    { id: "pikachu", name: "皮卡丘", src: "assets/pikachu-travel-cutout.png" },
    { id: "piplup", name: "波加曼", src: "assets/piplup-travel-cutout.png" },
    { id: "mew", name: "夢幻", src: "assets/mew-travel-cutout.png" }
  ];
  const winterStops = {
    "new-chitose-airport": { x: 64, y: 320, label: "機場抵達", lx: 12, ly: 350, width: 104 },
    "nippon-rentacar-new-chitose": { x: 146, y: 320, label: "接駁取車", lx: 122, ly: 350, width: 106 },
    "premier-cabin-asahikawa": { x: 300, y: 88, label: "旭川入住", lx: 244, ly: 113, width: 116 },
    "aeon-mall-asahikawa-ekimae": { x: 310, y: 220, label: "AEON 站前", lx: 258, ly: 246, width: 112 },
    "asahikawa-heiwa-dori": { x: 170, y: 186, label: "平和通晚餐", lx: 112, ly: 212, width: 116 }
  };
  const speeds = [1, 2, 4];
  let speedIndex = 0;
  let previewPosition = null;
  let playback = null;
  let playbackContext = "";
  let playing = false;
  let animationFrame = null;
  let previousFrameTime = null;
  let focusedCardKey = "";
  let inspectMapStop = false;
  const travelTools = window.HOKKAIDO_TRAVEL_TOOLS;
  const viewKey = "hokkaido-planner-view";
  const progressCache = new Map();
  const validModes = ["overview", "edit", "travel"];
  const requestedView = new URLSearchParams(window.location.search).get("view");
  const savedView = readLocalStorage(viewKey);
  let mode = validModes.includes(requestedView) ? requestedView : validModes.includes(savedView) ? savedView : "overview";
  let feedback = "";
  let undoProgress = null;
  let progressContext = "";
  let pendingMeal = null;
  const mealChoicesByDay = {
    2: [{ id: "d2-dinner-choice", title: "富良野晚餐", meal: "晚餐", options: dayOptionalSpots[2].dinnerIds, insertionIndex: getDayDinnerInsertionIndex }],
    3: [
      { id: "d3-lunch-choice", title: "小樽午餐", meal: "午餐", options: dayThreeLunchIds, insertionIndex: getDayThreeLunchInsertionIndex },
      { id: "d3-dinner-choice", title: "小樽運河後晚餐", meal: "晚餐", options: dayThreeDinnerIds, insertionIndex: getDayDinnerInsertionIndex }
    ],
    5: [{ id: "d5-dinner-choice", title: "白色戀人公園後晚餐", meal: "晚餐", options: dayFiveDinnerIds, insertionIndex: getDayDinnerInsertionIndex }]
  };
  const dayEightHotelId = "lagent-hakodate-ekimae";
  const dayEightMorningStops = {
    "d8-luggage-drop": { name: "La'gent Stay 寄行李", type: "入住飯店" },
    "d8-car-return": { name: "加油、函館站前還車", type: "租車" }
  };
  const dayTabs = document.getElementById("day-tabs");
  const previousDays = document.getElementById("day-tabs-prev");
  const nextDays = document.getElementById("day-tabs-next");
  let dayNavContext = "";
  let dayDrag = null;
  let draggedDates = false;

  function updateDayArrows() {
    if (!dayTabs || !previousDays || !nextDays) return;
    previousDays.disabled = dayTabs.scrollLeft <= 2;
    nextDays.disabled = dayTabs.scrollLeft + dayTabs.clientWidth >= dayTabs.scrollWidth - 2;
  }
  function refreshDayNavigation() {
    const context = `${mode}|${state.selectedDay}|${dayTabs?.clientWidth || 0}`;
    if (dayTabs && context !== dayNavContext) {
      dayNavContext = context;
      const active = dayTabs.querySelector(".day-tab.active");
      if (active) {
        const strip = dayTabs.getBoundingClientRect();
        const tab = active.getBoundingClientRect();
        if (tab.left < strip.left) dayTabs.scrollLeft += tab.left - strip.left - 4;
        else if (tab.right > strip.right) dayTabs.scrollLeft += tab.right - strip.right + 4;
      }
    }
    updateDayArrows();
  }
  function scrollDates(direction) {
    if (!dayTabs) return;
    dayTabs.scrollBy({ left: direction * Math.max(140, dayTabs.clientWidth * .8), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  previousDays?.addEventListener("click", () => scrollDates(-1));
  nextDays?.addEventListener("click", () => scrollDates(1));
  dayTabs?.addEventListener("scroll", updateDayArrows, { passive: true });
  window.addEventListener("resize", refreshDayNavigation);
  dayTabs?.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    draggedDates = false;
    dayDrag = { x: event.clientX, left: dayTabs.scrollLeft, pointer: event.pointerId };
  });
  dayTabs?.addEventListener("pointermove", (event) => {
    if (!dayDrag || event.pointerId !== dayDrag.pointer) return;
    if (event.buttons === 0) { endDateDrag(event); return; }
    const delta = event.clientX - dayDrag.x;
    if (!draggedDates && Math.abs(delta) < 6) return;
    draggedDates = true;
    dayTabs.classList.add("is-dragging");
    dayTabs.setPointerCapture(event.pointerId);
    dayTabs.scrollLeft = dayDrag.left - delta;
    event.preventDefault();
  });
  function endDateDrag(event) {
    if (!dayDrag || event.pointerId !== dayDrag.pointer) return;
    if (dayTabs.hasPointerCapture(event.pointerId)) dayTabs.releasePointerCapture(event.pointerId);
    dayDrag = null;
    dayTabs.classList.remove("is-dragging");
    updateDayArrows();
  }
  dayTabs?.addEventListener("pointerup", endDateDrag);
  dayTabs?.addEventListener("pointercancel", endDateDrag);
  dayTabs?.addEventListener("lostpointercapture", endDateDrag);
  dayTabs?.addEventListener("click", (event) => {
    if (!draggedDates) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    draggedDates = false;
  }, true);

  function dayTenRouteKey() { return `hokkaido-d10-route-${state.syncCode || "local"}`; }

  function stationRouteActive(day = state.selectedDay) {
    return day === 10 && readLocalStorage(dayTenRouteKey()) === "station" && travelTools.stationSupported(state.plan[10] || []);
  }

  function travelIds(day = state.selectedDay) {
    const ids = travelTools.ids(day, state.plan[day] || [], stationRouteActive(day));
    if (day === 8 && isDayTimingDraftApplicable(day)) {
      return [...Object.keys(dayEightMorningStops), ...ids.filter(id => id !== dayEightHotelId), dayEightHotelId];
    }
    return ids;
  }

  function travelSpot(id, day = state.selectedDay) {
    if (day === 8 && Object.hasOwn(dayEightMorningStops, id)) {
      return { id, area: "函館", ...dayEightMorningStops[id] };
    }
    return travelTools.spot(day, spotById(id), stationRouteActive(day));
  }

  function travelTiming(id, day = state.selectedDay) {
    const station = stationRouteActive(day);
    if (station && id === "hakodate-station-airport-bus") return dayTenTimingDraft[id];
    if (day === 8 && id === dayEightHotelId && isDayTimingDraftApplicable(8)) {
      const [time, , note] = getDailyTimingDraft(8).rows.find(row => row[3]?.includes(id));
      return { time, note };
    }
    return travelTools.timing(day, id, station) || getTimingDraftForStop(day, id);
  }

  function airportBusQuickInfoHtml(ids) {
    const busId = "hakodate-station-airport-bus";
    if (state.selectedDay !== 10 || !ids.includes(busId)) return "";
    const busNav = navigationFor(busId);
    const { departure, arrival } = dayTenBusTarget;
    return `<section class="airport-bus-quick" aria-label="D10 機場巴士重點">
      <div>
        <p><strong>13:10 前到函館站 11 號站牌</strong></p>
        <p><strong>${escapeHtml(departure)}</strong> 發車 → <strong>${escapeHtml(arrival)}</strong> 到機場</p>
      </div>
      <a href="${escapeHtml(busNav.url)}" target="_blank" rel="noopener noreferrer" aria-label="步行導航到函館站 11 號站牌">站牌導航</a>
      <p class="airport-bus-quick-note">星宇 <strong>17:00 截止報到</strong>。${escapeHtml(dayTenBusCashNote)}</p>
    </section>`;
  }

  function routeChoiceHtml() {
    if (state.selectedDay !== 10) return "";
    const active = stationRouteActive();
    const supported = travelTools.stationSupported(state.plan[10] || []);
    return `<section class="travel-route-picker" aria-label="D10 當天路線"><div role="group" aria-label="選擇 D10 路線"><button type="button" data-day-ten-route="main" aria-pressed="${!active}">原路線</button><button type="button" data-day-ten-route="station" aria-pressed="${active}" ${supported ? "" : "disabled"}>車站備案</button></div><p>${active ? "已採用車站備案：下一站與導航已切換，不再前往朝市或元町。" : "朝市未開時可改車站備案。"} 路線選擇只存這支手機，可隨時切回；不改團員共編清單。${supported ? "" : " 此日清單已調整，請先核對備案是否適用。"}</p></section>`;
  }

  function timingNoticeHtml() {
    if (stationRouteActive() || !travelIds().length || isDayTimingDraftApplicable(state.selectedDay)) return "";
    return `<p class="travel-timing-notice" role="status"><strong>這天需重新估時</strong>：景點或順序與原規劃不同。目前只列停留參考，不代表已重算車程、用餐及抵達時刻。</p>`;
  }

  function progressKey(day = state.selectedDay) {
    return travelTools.progressKey(`hokkaido-journey-20261223-${state.syncCode || "local"}`, stationRouteActive(day));
  }

  function progress(day = state.selectedDay) {
    const key = progressKey(day);
    if (progressCache.has(key)) return progressCache.get(key);
    let saved = {};
    try {
      const raw = JSON.parse(readLocalStorage(key) || "{}");
      if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        for (let day = 1; day <= 10; day += 1) {
          saved[day] = {};
          for (const [id, status] of Object.entries(raw[day] || {})) {
            const meal = mealChoicesByDay[day]?.some(choice => choice.id === id);
            if ((meal && status === "skipped") || (travelSpot(id, day) && ["done", "skipped"].includes(status))) {
              saved[day][id] = status;
            }
          }
        }
      }
    } catch {
      saved = {};
    }
    progressCache.set(key, saved);
    return saved;
  }

  function statusFor(id, day = state.selectedDay) {
    return progress(day)[day]?.[id] || "pending";
  }

  function nextMealChoice(ids, nextIndex) {
    return mealChoicesByDay[state.selectedDay]?.find(choice => {
      if (statusFor(choice.id) === "skipped" || ids.some(id => choice.options.includes(id))) return false;
      const index = choice.insertionIndex(ids);
      return index >= 0 && index <= nextIndex && !ids.slice(index).some(id => statusFor(id) === "done");
    });
  }

  function isOptional(id, day = state.selectedDay) {
    const draft = typeof getDailyTimingDraft === "function" ? getDailyTimingDraft(day) : typeof dailyTimingDrafts === "undefined" ? null : dailyTimingDrafts[day];
    if (day === 4) return dayFourOptionalStopIds.includes(id);
    if (day === 9) return false;
    return travelTools.optional(day, id, draft, dayOneTimingDraft);
  }

  function durationText(spot) {
    const hours = /^(\d+(?:\.\d+)?)h$/.exec(spot.time);
    if (!hours) return spot.time || "時間待估";
    const minutes = Math.round(Number(hours[1]) * 60);
    return minutes ? `停留約 ${minutes} 分鐘` : "抵達點";
  }

  function timingText(spot) {
    const timing = travelTiming(spot.id);
    if (state.selectedDay === 5 && ["unagi-nakajima", "tokuju-n-place"].includes(spot.id)) {
      return (spot.id === "unagi-nakajima" ? "11:30" : "17:30") + " · 已訂位";
    }
    return timing ? timing.time : `${durationText(spot)} · 時段待估`;
  }

  function summaryText(spot, day = state.selectedDay) {
    const summaries = {
      "new-chitose-airport": "BR166 11:00 抵達，先入境、領行李，再留約 1 小時逛機場；13:15 左右前往租車櫃台。",
      "nippon-rentacar-new-chitose": "到國內線 1F「到着口3」附近的 NIPPON 櫃台報到，搭接駁車到營業所取車。",
      "premier-cabin-asahikawa": "機場逛街、取車後約 14:15 出發往旭川，途中補餐、休息；約 17:45 入住放行李；青池另作可略過支線，通常趕不上 17:00。",
      "aeon-mall-asahikawa-ekimae": "步行到站前 AEON，先補雪靴、防滑鞋與保暖配件。",
      "asahikawa-heiwa-dori": "在站前商店街散步、找晚餐，吃完回飯店休息。",
      hachimanzaka: statusFor("goryokaku", day) === "skipped" ? "從函館駅前搭 5 系統往函館どつく前，末広町下車。" : "09:45 走回五稜郭公園前電停，搭 5 系統往函館どつく前→末廣町（末広町）下車，再上坡拍港景；2 系統不經這站。",
      "kanemori-warehouse": "八幡坂下坡後逛金森；午餐與咖啡安排在海灣周邊，14:15 離開。",
      "hakodate-mt": "14:45 抵達山麓站為目標，預留排隊；下午上山看日景轉夜景，17:00 開始下山。",
      "hakodate-hachimangu": "確認開放、往返計程車與天候後，23:00 從飯店搭車前往函館八幡宮，00:45 回程。任一項未確定就在飯店跨年。",
      "morning-market": "朝市有開才去；未開改函館站內備案，取代元町往返。退房帶著行李去車站採買、吃午餐，13:10 前到機場巴士乘車處。",
      motomachi: "10:15 前退房寄行李；函館駅前搭 2 往谷地頭／5 往函館どつく前→十字街下車。11:45 折返，搭往湯の川→函館駅前。",
      "hakodate-airport": "14:10 前後到國際線 1F 為目標；JX861 18:00 起飛，星宇櫃檯一般 15:30 開始、17:00 截止報到。"
    };
    const timing = travelTiming(spot.id, day);
    if (stationRouteActive(day) && timing) return timing.note;
    if (timing && summaries[spot.id]) return summaries[spot.id];
    if (timing?.note) return timing.note;
    return spot.best || spot.desc;
  }

  function navigationFor(id, day = state.selectedDay) {
    if (day === 8 && isDayTimingDraftApplicable(8)) {
      const stage = {
        "d8-luggage-drop": { targetId: dayEightHotelId, mode: "driving", label: "開車到飯店寄行李" },
        "d8-car-return": { destination: "ニッポンレンタカー 函館駅前営業所 函館市若松町22番5号", mode: "driving", label: "NIPPON 門市導航" },
        "lucky-pierrot-hakodate-station": { targetId: id, mode: "walking", label: "步行導航" }
      }[id];
      if (stage) {
        const destination = stage.destination || getDrivingPlaceQuery(spotById(stage.targetId));
        const url = daySixStepUrl({ destination, mode: stage.mode });
        return { url: stage.mode === "driving" ? url + "&dir_action=navigate" : url,
          label: stage.label, showPlannedRoute: false };
      }
    }
    if (day === 9 && id === "hakodate-hachimangu") {
      return { url: daySixStepUrl({ mapOnly: true, destination: "函館八幡宮 函館市谷地頭町2-5" }), label: "給司機看八幡宮", mode: "" };
    }
    if (id === "hokkaido-shikisai-hakodate" && stationRouteActive(day)) {
      const destination = "JR函館駅 正面入口 函館市若松町12-13";
      return { url: daySixStepUrl({ destination, mode: "walking" }), label: "步行導航", mode: "walking" };
    }
    const { index, skipNakajimaPark, previous } = journeyTransportContext(id, day);
    const nav = getStopNavigation(day, index, spotById(id), skipNakajimaPark, previous);
    if (day === 10 && id === "motomachi" && !stationRouteActive(day)) {
      nav.beforeUrl = daySixStepUrl({ destination: drivingPlaceOverrides["lagent-hakodate-ekimae"], mode: "walking" });
      nav.beforeLabel = "先回飯店寄行李";
    }
    if (day === 10 && id === "hakodate-station-airport-bus" && !stationRouteActive(day) && previous !== "" && state.plan[day][index - 1] === "motomachi") {
      nav.beforeUrl = daySixStepUrl({ destination: "十字街停留場 函館市電", mode: "walking" });
      nav.beforeLabel = "先走到十字街";
      nav.label = "取行李後去 11 號";
    }
    return { ...nav, url: nav.boardingUrl || nav.url, label: nav.boardingLabel || (nav.label === "地圖" ? "開啟地圖" : nav.label),
      showPlannedRoute: day === 8 && id === dayEightHotelId && previous ? false : nav.showPlannedRoute };
  }

  function journeyTransportContext(id, day = state.selectedDay) {
    const stops = state.plan[day] || [];
    const index = stops.indexOf(id);
    const skipNakajimaPark = day === 5 && statusFor("nakajima-park", day) === "skipped";
    let previous;
    if (day === 10 && id === "hakodate-station-airport-bus" && statusFor("motomachi", day) === "skipped") previous = "";
    if (day === 9 && id === "hachimanzaka" && stops[index - 1] === "goryokaku" && statusFor("goryokaku", day) === "skipped") previous = "";
    if (day === 8 && isDayTimingDraftApplicable(8)) {
      if (id === "goryokaku-tower" && stops[index - 1] === "goryokaku" && statusFor("goryokaku", day) !== "done") {
        previous = "lucky-pierrot-hakodate-station";
      }
      if (id === dayEightHotelId) previous = "hakodate-shunka-sushi";
    }
    return { day, index, skipNakajimaPark, previous };
  }

  function journeyTransportHtml(id) {
    if (id === "hakodate-station-airport-bus" && (stationRouteActive() || statusFor("motomachi") === "skipped")) return "";
    const { day, index, skipNakajimaPark, previous } = journeyTransportContext(id);
    return stopTransportHtml(day, index, id, skipNakajimaPark, previous);
  }

  function companionGroupTransform(x, y) {
    const width = 32;
    const count = companions.length;
    const groupWidth = count * width + (count - 1) * 6;
    const left = Math.max(8, Math.min(380 - groupWidth - 8, x - groupWidth / 2));
    return `translate(${left} ${y - (playback?.winter ? 78 : 52)})`;
  }

  function mapCompanionsHtml() {
    const pals = companions;
    const point = activeMapPoint(0);
    const width = 32;
    const height = 40;
    return `<g data-pals-marker class="journey-pals-marker" transform="${companionGroupTransform(point.x, point.y)}" aria-hidden="true">${pals.map((pal, index) => `<g data-map-companion="${pal.id}" transform="translate(${index * (width + 6)} 0)"><g class="journey-pal-motion motion-${pal.id}"><image class="journey-pal-${pal.id}" href="${pal.src}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" /></g></g>`).join("")}</g>`;
  }

  function playbackOrigin(ids) {
    const baseDeparture = getDayDeparture(state.selectedDay);
    const departure = stationRouteActive() && baseDeparture ? { ...baseDeparture, note: "先吃早餐，09:15 開始整理，10:00 前退房後帶著全部行李步行到函館站，採買、用餐與休息；13:10 前到站前巴士乘車處。" } : baseDeparture;
    if (!departure || !ids.length) return null;
    return { id: `day-${state.selectedDay}-departure`, name: departure.name,
      shortName: departure.hotel.note, type: "飯店出發", departure };
  }

  function playbackSpot(id) {
    return id === playback?.origin?.id ? playback.origin : travelSpot(id);
  }

  function nextPlaybackStop() {
    return playback?.stops.find(stop => !stop.origin && statusFor(stop.id) === "pending");
  }

  function createPlayback(ids) {
    const origin = playbackOrigin(ids);
    const stopTimes = ids.map(id => ({ id, ...mapTiming(travelTiming(id)?.time) }));
    const departure = mapTiming(origin?.departure.time);
    const timed = stopTimes.length > 0 && stopTimes.every((stop, index) =>
      Number.isFinite(stop.start) && stop.end >= stop.start && (!index ||
        (stop.start > stopTimes[index - 1].start && stop.start >= stopTimes[index - 1].end))) &&
      (!origin || (departure && departure.start < stopTimes[0].start));
    const stops = stopTimes.map((stop, index) => {
      if (timed) return stop;
      const position = (index + (origin ? 1 : 0)) * 100;
      return { ...stop, start: position, end: position };
    });
    if (origin) {
      const start = timed ? departure.start : 0;
      stops.unshift({ id: origin.id, start, end: start, origin: true, clock: departure?.clock });
    }
    return { stops, origin, timed, winter: state.selectedDay === 1 && ids.length > 0 && ids.every((id) => winterStops[id]), min: stops[0]?.start || 0, max: Math.max((stops.at(-1)?.end || 0), (stops[0]?.start || 0) + 1) };
  }

  function mapTiming(value = "") {
    const match = /^(\d{2}):(\d{2})(?:–(翌日)?(\d{2}):(\d{2}))?/.exec(value);
    if (!match) return null;
    const [, hour, minute, nextDay, endHour, endMinute] = match;
    const start = Number(hour) * 60 + Number(minute);
    const end = endHour ? Number(endHour) * 60 + Number(endMinute) + (nextDay ? 1440 : 0) : start;
    return { start, end, clock: `${hour}:${minute}` };
  }

  function timeLabel(value) {
    return `${value >= 1440 ? "翌日 " : ""}${String(Math.floor(value / 60) % 24).padStart(2, "0")}:${String(Math.floor(value) % 60).padStart(2, "0")}`;
  }

  function playbackPosition() {
    if (!playback?.stops.length) return null;
    const actualNext = nextPlaybackStop();
    const initialPosition = playback.origin && actualNext === playback.stops[1] ? playback.min : actualNext?.start;
    const position = Math.max(playback.min, Math.min(playback.max, previewPosition ?? initialPosition ?? playback.max));
    if (!playback.timed) {
      const index = Math.min(playback.stops.length - 1, Math.floor(position / 100));
      const fraction = (position % 100) / 100;
      const to = Math.min(index + 1, playback.stops.length - 1);
      const moving = playing && fraction > 0 && to !== index;
      const stop = playback.stops[moving ? to : index];
      return { position, id: stop.id, from: index, to, fraction, moving, label: stop.origin ? "出發點" : `第 ${index + (moving ? 1 : 0) + (playback.origin ? 0 : 1)} 站` };
    }
    for (let index = 0; index < playback.stops.length; index += 1) {
      const stop = playback.stops[index];
      const previous = playback.stops[index - 1];
      if (position < stop.start && previous) {
        return { position, id: stop.id, from: index - 1, to: index, fraction: (position - previous.end) / (stop.start - previous.end), moving: true, label: timeLabel(position) };
      }
      if (position === stop.start || position < stop.end || index === playback.stops.length - 1) {
        return { position, id: stop.id, from: index, to: index, fraction: 0, moving: false, label: timeLabel(position) };
      }
    }
    return null;
  }

  function activeMapPoint(index) {
    if (playback?.winter) return winterStops[playback.stops[index]?.id];
    const row = Math.floor(index / 2);
    const column = row % 2 ? 1 - index % 2 : index % 2;
    const y = 110 + row * 95;
    return { x: column ? 286 : 94, y, lx: column ? 202 : 10, ly: y + 22, width: 168 };
  }

  function routeGeometry(ids) {
    const points = ids.map((id, index) => ({ id, ...activeMapPoint(index) }));
    const segments = points.slice(1).map((point, index) => {
      const previous = points[index];
      const middleY = (previous.y + point.y) / 2;
      let curve = `C ${previous.x} ${middleY} ${point.x} ${middleY} ${point.x} ${point.y}`;
      if (!playback?.winter && previous.x === point.x) {
        const edge = point.x < 190 ? 6 : 374;
        curve = `C ${edge} ${previous.y + 8} ${edge} ${point.y - 8} ${point.x} ${point.y}`;
      }
      if (playback?.winter && previous.id === "nippon-rentacar-new-chitose" && point.id === "premier-cabin-asahikawa") curve = "C 202 312 242 268 230 220 S 250 130 300 88";
      if (playback?.winter && previous.id === "premier-cabin-asahikawa" && point.id === "aeon-mall-asahikawa-ekimae") curve = "C 358 110 356 180 310 220";
      if (playback?.winter && previous.id === "aeon-mall-asahikawa-ekimae" && point.id === "asahikawa-heiwa-dori") curve = "C 270 292 202 260 170 186";
      return { d: `M ${previous.x} ${previous.y} ${curve}`, curve };
    });
    return { points, segments, path: points.length ? `M ${points[0].x} ${points[0].y} ${segments.map((segment) => segment.curve).join(" ")}` : "" };
  }

  function winterFocusCardHtml(id, preview = false) {
    if (id && id === playback?.origin?.id) {
      const origin = playback.origin;
      return `<div class="winter-focus-top"><span class="winter-focus-eyebrow">今天從這裡出發</span><span>${escapeHtml(origin.departure.time)} · 日本時間</span></div>
        <h3 id="journey-next-title" tabindex="-1">${escapeHtml(origin.name)}</h3>
        <p class="winter-focus-summary">${escapeHtml(origin.departure.note || (origin.departure.checkout ? "退房、帶齊行李後，前往今天第一站。" : "從飯店出發，遊覽後回同一間飯店休息。"))}</p>
        <div class="winter-focus-actions"><a href="${escapeHtml(getAccommodationMapUrl(origin.departure.hotel))}" target="_blank" rel="noopener noreferrer">↗ 飯店地圖</a></div>
        <button type="button" class="winter-return" data-player-return>↶ 回到實際進度</button>`;
    }
    const spot = travelSpot(id);
    if (!spot) {
      const hasMainStops = Boolean(playback?.stops.length);
      return `<p class="winter-focus-eyebrow">${hasMainStops ? "今天的主要安排已結束" : "今天還沒有主要行程"}</p><h3 id="journey-next-title" tabindex="-1">${hasMainStops ? (state.selectedDay === 10 ? "把回憶帶回家，旅途平安" : "慢慢休息，明天再出發") : "先挑幾個想去的地方"}</h3><p>${hasMainStops ? "可以回顧今天走過的地方，也可以隨體力看看彈性選項。" : "從右上角「更多」選擇編輯行程，加入想去的景點。"}</p>`;
    }
    const nav = navigationFor(id);
    const logistics = stationRouteActive() && id === "lagent-hakodate-ekimae" ? null : getSpotLogistics(id);
    const planIndex = (state.plan[state.selectedDay] || []).indexOf(id);
    const transportGuide = journeyTransportHtml(id);
    return `<div class="winter-focus-top"><span class="winter-focus-eyebrow">${preview ? "預覽站點" : "下一站"}</span><span>${escapeHtml(timingText(spot))}</span></div>
      <h3 id="journey-next-title" tabindex="-1">${escapeHtml(spot.name)}</h3><p class="winter-focus-summary">${escapeHtml(summaryText(spot))}</p>

      <div class="winter-focus-actions${nav.beforeUrl ? ' has-boarding' : ''}">${nav.beforeUrl ? `<a href="${escapeHtml(nav.beforeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(nav.beforeLabel)}</a>` : ""}<a href="${escapeHtml(nav.url)}" target="_blank" rel="noopener noreferrer">↗ ${nav.label}</a><button type="button" data-winter-info aria-expanded="false" aria-controls="winter-focus-info">查看詳情 ⌄</button></div>
      ${transportGuide}
      ${dayTenMorningBackupHtml(state.selectedDay, id)}
      ${state.selectedDay === 10 && id === "hakodate-station-airport-bus" ? airportBusTimetableHtml() : ""}
      <div id="winter-focus-info" class="winter-focus-info" hidden>${nav.note ? `<p>${escapeHtml(nav.note)}</p>` : ""}${id === "morning-market" || !spot.desc ? "" : `<p>${escapeHtml(spot.desc)}</p>`}${transportGuide || stationRouteActive() || id === "morning-market" || nav.showPlannedRoute === false ? "" : `<p>${escapeHtml(getDriveInfoForStop(state.selectedDay, planIndex, id))}</p>`}${nav.showPlannedRoute === false ? "" : plannedDrivingRouteHtml(state.selectedDay, planIndex, id)}${logistics?.hours ? `<p><strong>開放／營業：</strong>${escapeHtml(logistics.hours)}</p>` : ""}${logistics?.tickets ? `<p><strong>票券：</strong>${escapeHtml(logistics.tickets)}</p>` : ""}</div>
      ${preview ? `<button type="button" class="winter-return" data-player-return>↶ 回到實際進度</button>` : `<div class="formal-stop-actions"><button type="button" data-journey-status="done" data-journey-id="${id}">✓ 完成，前往下一站</button><button type="button" data-journey-status="skipped" data-journey-id="${id}">略過</button></div>`}`;
  }

  function pausePlayback() {
    playing = false;
    host.classList.remove("is-playing");
    previousFrameTime = null;
    if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  function focusCardHtml(id, preview = false) {
    return winterFocusCardHtml(id, preview);
  }

  function pendingMealCardHtml(meal) {
    return `<p class="winter-focus-eyebrow">接下來去哪裡</p>
      <h3 id="journey-next-title" tabindex="-1">${meal.title}</h3>
      <div class="formal-stop-actions">
        <button type="button" data-open-journey-meal>看${meal.meal}選項</button>
        <button type="button" data-journey-status="skipped" data-journey-id="${meal.id}">先略過</button>
      </div>`;
  }

  function paintPlayback() {
    if (mode !== "travel" || host.hidden) return;
    const position = playbackPosition();
    if (!position) return;
    const actualNext = nextPlaybackStop()?.id;
    const meal = inspectMapStop ? null : pendingMeal;
    const cardId = inspectMapStop ? position.id : meal?.id || actualNext;
    const cardKey = `${cardId}|${inspectMapStop}`;
    if (focusedCardKey !== cardKey) {
      focusedCardKey = cardKey;
      host.querySelector(".journey-next-card").innerHTML = meal ? pendingMealCardHtml(meal) : focusCardHtml(cardId, inspectMapStop);
    }
    const from = activeMapPoint(position.from);
    const to = activeMapPoint(position.to);
    const fraction = Math.max(0, Math.min(1, position.fraction));
    const segments = [...host.querySelectorAll("[data-route-segment]")];
    const lengths = segments.map((segment) => segment.getTotalLength());
    const segment = position.from !== position.to ? segments[position.from] : null;
    const location = segment ? segment.getPointAtLength(lengths[position.from] * fraction) : { x: from.x + (to.x - from.x) * fraction, y: from.y + (to.y - from.y) * fraction };
    host.querySelector("[data-pals-marker]")?.setAttribute("transform", companionGroupTransform(location.x, location.y));
    host.classList.toggle("is-playing", playing);
    host.querySelectorAll("[data-map-stop]").forEach(node => {
      const selected = node.dataset.mapStop === position.id;
      node.classList.toggle("is-preview", selected);
      node.parentElement.setAttribute("aria-pressed", String(selected));
    });
    const resetButton = host.querySelector("[data-map-reset]");
    if (resetButton) resetButton.disabled = previewPosition === null;
    const label = host.querySelector("[data-player-time]");
    if (label) label.textContent = position.label;
    const caption = host.querySelector("[data-player-caption]");
    if (caption) caption.textContent = `${position.moving ? "前往 " : ""}${playbackSpot(position.id).name}`;
    const slider = host.querySelector("[data-player-slider]");
    const percent = (position.position - playback.min) / (playback.max - playback.min) * 100;
    if (slider) {
      slider.value = String(position.position);
      slider.setAttribute("aria-valuetext", `${position.label} ${position.moving ? "前往" : ""}${playbackSpot(position.id).name}`);
      slider.style.setProperty("--playback-fill", `${percent}%`);
    }
    const trail = host.querySelector(".journey-map-trail");
    const totalLength = lengths.reduce((sum, length) => sum + length, 0);
    const travelled = lengths.slice(0, position.from).reduce((sum, length) => sum + length, 0) + (position.from !== position.to ? (lengths[position.from] || 0) * fraction : 0);
    const routePercent = totalLength ? travelled / totalLength * 100 : 0;
    if (trail) trail.setAttribute("stroke-dasharray", `${routePercent} 100`);
    const playButton = host.querySelector("[data-player-toggle]");
    if (playButton) { playButton.textContent = playing ? "Ⅱ" : "▶"; playButton.setAttribute("aria-label", playing ? "暫停行程播放" : "播放行程"); playButton.setAttribute("aria-pressed", String(playing)); }
    const speed = host.querySelector("[data-player-speed]");
    if (speed) {
      speed.textContent = `×${speeds[speedIndex]}`;
      speed.setAttribute("aria-label", `播放速度 ${speeds[speedIndex]} 倍，點按切換`);
    }
  }

  function animatePlayback(timestamp) {
    if (!playing || !playback) return;
    const elapsed = previousFrameTime === null ? 0 : Math.min((timestamp - previousFrameTime) / 1000, 0.25);
    previousFrameTime = timestamp;
    const rate = playback.timed ? Math.max(8, (playback.max - playback.min) / 60) : 20;
    previewPosition = Math.min(playback.max, (previewPosition ?? playback.min) + elapsed * rate * speeds[speedIndex]);
    if (previewPosition >= playback.max) pausePlayback();
    paintPlayback();
    if (playing) animationFrame = window.requestAnimationFrame(animatePlayback);
  }

  function previewStop(id) {
    const stop = playback?.stops.find((item) => item.id === id);
    if (!stop) return;
    pausePlayback();
    inspectMapStop = false;
    previewPosition = stop.start;
    paintPlayback();
  }

  function mapHtml(ids, nextId) {
    if (!ids.length) return "";
    const mapIds = playback.stops.map(stop => stop.id);
    const { points, segments, path } = routeGeometry(mapIds);
    const height = playback.winter ? 394 : points.at(-1).y + 82;
    const areas = [...new Set(ids.map(id => playbackSpot(id).area).filter(Boolean))];
    const cityBackup = state.selectedDay === 2 && ids.includes("sunagawa-highway-oasis");
    const background = playback.winter
      ? `<image href="assets/day1-winter-scene.svg?v=20261026-contrast" width="380" height="394" aria-hidden="true" />`
      : scenes.background(state.selectedDay, height, cityBackup ? "city" : undefined);
    const shortNames = {
      "apa-sapporo-susukino-ekinishi": "APA 入住", "lagent-hakodate-ekimae": "函館入住",
      "toya-kohan-tei": "洞爺湖入住", "hakodate-station-airport-bus": "機場巴士",
      "sapporo-beer-museum": "啤酒博物館", "toriton-kita8": "Toriton 壽司", "muroran-hakucho-bridge-view": "白鳥大橋",
      "lucky-pierrot-goryokaku": "小丑漢堡", "shiroi-koibito-park": "白色戀人公園", "tokuju-n-place": "德壽圓山店", "maruyama-class": "圓山商場",
      "kamifurano-mansaku": "まん作蕎麥麵", "otaru-new-sanko": "ニュー三幸", "otaru-chiikawa": "吉伊卡哇", "otaru-gunjo-sui": "群青・翠",
      "sapporo-fushimi-inari": "札幌伏見稻荷",
      "daimaru-sapporo": "大丸／寶可夢", "pokemon-center-sapporo": "寶可夢中心", "cocono-susukino": "COCONO", "stellar-place": "Stellar Place",
      "sapporo-pole-town": "Pole Town", "kinotoya-bake-pole-town": "KINOTOYA", "3coins-pole-town": "3COINS",
      "ramen-haruka": "拉麵悠", "tanukikoji-shopping-street": "狸小路", "lucky-pierrot-hakodate-station": "站前小丑漢堡",
      "hakodate-shunka-sushi": "旬花迴轉壽司", "hokkaido-shikisai-hakodate": "函館站採買",
      "d8-luggage-drop": "飯店寄行李", "d8-car-return": "加油還車",
      "hakodate-hachimangu": "八幡宮初詣"
    };
    return `<section class="journey-map-shell winter-map-shell" aria-label="Day ${state.selectedDay} 插畫路線與播放">
      <div class="winter-map-topline"><span>${escapeHtml(areas.join(" → ") || scenes.days[state.selectedDay - 1].place)}</span><span>路線示意</span></div>
      <div class="journey-playback" id="journey-playback">
        <div class="journey-playback-caption"><strong data-player-time></strong><span data-player-caption></span></div>
        <div class="journey-playback-controls">
          <button type="button" data-player-toggle aria-label="播放行程" aria-pressed="false">▶</button>
          <input type="range" data-player-slider aria-label="行程播放進度" min="${playback.min}" max="${playback.max}" step="0.1" value="${playback.min}" />
          <button type="button" data-player-speed aria-label="播放速度 1 倍，點按切換">×1</button>
        </div>
        <div class="winter-map-actions">
          <button type="button" data-player-details>查看站點詳情</button>
          <button type="button" data-player-return data-map-reset disabled>回到實際進度</button>
        </div>
      </div>
      <div class="winter-map-legend"><span class="winter-map-key is-current">預覽位置</span><span class="winter-map-key is-next">下一站</span><span class="winter-map-key is-done">已完成</span></div>
      <svg viewBox="0 0 380 ${height}" class="journey-map journey-winter-map" role="group" aria-label="北海道主題插畫路線示意，點站點可預覽">
        <g class="winter-map-landscape">${background}</g>
        <path class="winter-road-base" d="${path}" />
        <path class="journey-map-road" d="${path}" /><path class="journey-map-trail" d="${path}" pathLength="100" stroke-dasharray="0 100" />
        ${segments.map((segment, index) => `<path d="${segment.d}" data-route-segment="${index}" fill="none" stroke="none" />`).join("")}
        ${playback.winter ? mapCompanionsHtml() : ""}
        ${points.map((point, index) => {
          const origin = point.id === playback.origin?.id;
          const spot = playbackSpot(point.id);
          const status = origin ? "departure" : statusFor(point.id);
          const stopNumber = index + (playback.origin ? 0 : 1);
          const clock = playback.stops[index].clock;
          const cleanName = (origin ? spot.shortName : point.label || shortNames[point.id] || spot.name).replace(/（.*?）|\(.*?\)/g, "").trim();
          const chars = Array.from(cleanName);
          const useShortName = !origin && Boolean(shortNames[point.id]);
          const name = playback.winter || useShortName || chars.length <= 10 ? cleanName : `${chars.slice(0, 9).join("")}…`;
          const isNext = point.id === nextId;
          return `<a href="#journey-playback" role="button" data-preview-stop="${point.id}" aria-label="預覽${escapeHtml(spot.name)}${isNext ? "，下一站" : ""}" aria-pressed="false">
            ${!playback.winter ? scenes.icon(origin ? "city" : scenes.spotIcon(spot), point.x, point.y - 24, .42) : ""}
            <rect class="journey-map-hit-area" x="${point.x - 32}" y="${point.y - 30}" width="64" height="64" rx="22" />
            <g data-map-stop="${point.id}" class="journey-map-stop winter-stop ${isNext ? "is-next" : ""} is-${status}">
              <circle class="winter-stop-halo" cx="${point.x}" cy="${point.y}" r="19" />
              <circle class="winter-stop-pin" cx="${point.x}" cy="${point.y}" r="13" /><text x="${point.x}" y="${point.y + 4}" text-anchor="middle" class="winter-stop-number">${origin ? "起" : status === "done" ? "✓" : status === "skipped" ? "↷" : stopNumber}</text>
              <rect x="${point.lx}" y="${point.ly}" width="${point.width}" height="${playback.winter ? 28 : 41}" rx="12" />
              <text x="${point.lx + point.width / 2}" y="${point.ly + 18}" text-anchor="middle" class="winter-stop-label${playback.winter ? " is-day-one" : ""}">${playback.winter && clock ? `${clock} ` : ""}${escapeHtml(name)}</text>
              ${!playback.winter ? `<text x="${point.lx + point.width / 2}" y="${point.ly + 33}" text-anchor="middle" class="winter-stop-time">${origin ? (clock ? `${clock} 出發` : "出發點") : clock || `第 ${stopNumber} 站`}</text>` : ""}
            </g></a>`;
        }).join("")}
        ${!playback.winter ? mapCompanionsHtml() : ""}
      </svg>
    </section>`;
  }

  function stopHtml(id, index, nextId) {
    const spot = travelSpot(id);
    const status = statusFor(id);
    const nav = navigationFor(id);
    const logistics = stationRouteActive() && id === "lagent-hakodate-ekimae" ? null : getSpotLogistics(id);
    const timing = travelTiming(id);
    const transportGuide = journeyTransportHtml(id);
    return `
      <li class="journey-stop is-${status}${id === nextId ? " is-next" : ""}">
        <span class="journey-stop-dot" aria-hidden="true">${status === "done" ? "✓" : status === "skipped" ? "↷" : index + 1}</span>
        <details data-journey-details="${escapeHtml(id)}">
          <summary data-preview-stop="${id}" data-preview-from="timeline">
            <span class="journey-stop-time">${escapeHtml(timingText(spot))}</span>
            <strong>${escapeHtml(spot.name)}</strong>
            ${status === "pending" && id !== nextId && !isOptional(id) ? "" : `<span class="journey-stop-status">${status === "done" ? "已完成" : status === "skipped" ? "已略過" : id === nextId ? "下一站" : "有空再去"}</span>`}
          </summary>
          <div class="journey-stop-details">
            ${id === "morning-market" || !spot.desc ? "" : `<p>${escapeHtml(spot.desc)}</p>`}
            ${timing && !transportGuide && !stationRouteActive() && id !== "morning-market" && timing.note !== spot.desc ? `<p>${escapeHtml(timing.note)}</p>` : ""}
            ${transportGuide}
            ${dayTenMorningBackupHtml(state.selectedDay, id)}
            ${nav.showPlannedRoute === false ? "" : plannedDrivingRouteHtml(state.selectedDay, (state.plan[state.selectedDay] || []).indexOf(id), id)}
            ${logistics?.hours ? `<p><strong>開放：</strong>${escapeHtml(logistics.hours)}</p>` : ""}
            ${logistics?.tickets ? `<p><strong>票券：</strong>${escapeHtml(logistics.tickets)}</p>` : ""}
            ${id === "otaru-chiikawa" ? '<p><a class="small-button map-link" href="https://lin.ee/Di0FUyj" target="_blank" rel="noopener noreferrer">官方 LINE 整理券</a></p>' : ""}
            ${state.selectedDay === 10 && id === "hakodate-station-airport-bus" ? airportBusTimetableHtml() : ""}
            <div class="journey-row-actions">
              ${nav.beforeUrl ? `<a class="small-button map-link" href="${escapeHtml(nav.beforeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(nav.beforeLabel)}</a>` : ""}
              <a class="small-button map-link" href="${escapeHtml(nav.url)}" target="_blank" rel="noopener noreferrer">${nav.label}</a>
              <button class="small-button" type="button" data-journey-status="${status === "pending" ? "done" : "pending"}" data-journey-id="${escapeHtml(id)}">${status === "pending" ? "標為完成" : "改回待出發"}</button>
              ${status === "pending" ? `<button class="small-button" type="button" data-journey-status="skipped" data-journey-id="${escapeHtml(id)}">略過</button>` : ""}
            </div>
          </div>
        </details>
      </li>`;
  }

  function timelineHtml(ids, nextId) {
    const lunchIndex = state.selectedDay === 3 ? getDayThreeLunchInsertionIndex(ids) : getDayTwoLunchInsertionIndex(ids);
    const dinnerIndex = state.selectedDay === 5 && ids.includes("tokuju-n-place") ? -1 : getDayDinnerInsertionIndex(ids);
    const lunchHtml = () => `<li class="journey-lunch-choice" data-journey-meal="午餐">${state.selectedDay === 3 ? dayThreeLunchOptionsHtml() : dayTwoLunchOptionsHtml()}</li>`;
    const dinnerHtml = () => `<li class="journey-lunch-choice" data-journey-meal="晚餐">${dayDinnerOptionsHtml()}</li>`;
    return ids.map((id, index) => `${index === lunchIndex ? lunchHtml() : ""}${index === dinnerIndex ? dinnerHtml() : ""}${stopHtml(id, index, nextId)}`).join("")
      + (lunchIndex === ids.length ? lunchHtml() : "") + (dinnerIndex === ids.length ? dinnerHtml() : "");
  }

  function japanClock() {
    return new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  }

  function renderOverview() {
    pausePlayback();
    function highlights(places) {
      const route = places.filter(spot => !["入住飯店", "取車"].includes(spot.type));
      const pool = route.length ? route : places;
      if (pool.length <= 3) return pool;
      const featured = new Set(["otaru-tenguyama", "otaru-canal", "moiwa-yama", "goryokaku-tower", "hakodate-mt", "daimaru-sapporo", "pokemon-center-sapporo", "ningle-terrace", "shiroi-koibito-park"]);
      const chosen = new Set([pool[0].id]);
      pool.filter(spot => featured.has(spot.id)).slice(0, 2).forEach(spot => chosen.add(spot.id));
      if (chosen.size < 3) chosen.add(pool[pool.length - 1].id);
      if (chosen.size < 3) chosen.add(pool[Math.floor((pool.length - 1) / 2)].id);
      return pool.filter(spot => chosen.has(spot.id));
    }
    const shortNames = {
      "sapporo-beer-museum": "啤酒博物館", "toriton-kita8": "Toriton 壽司", "ramen-haruka": "拉麵悠",
      "otaru-tenguyama": "天狗山", "otaru-canal": "小樽運河", "hokkaido-shrine": "北海道神宮",
      "shiroi-koibito-park": "白色戀人公園", "moiwa-yama": "藻岩山夜景", "daimaru-sapporo": "大丸／寶可夢", "pokemon-center-sapporo": "寶可夢中心",
      "goryokaku-tower": "五稜郭塔", "lucky-pierrot-goryokaku": "小丑漢堡", "hakodate-mt": "函館山",
      "hakodate-station-airport-bus": "機場巴士", "new-chitose-airport": "新千歲機場", "hakodate-airport": "函館機場",
      "aeon-mall-asahikawa-ekimae": "站前 AEON", "asahikawa-heiwa-dori": "平和通買物公園"
    };
    const days = tripDates.map((date, index) => {
      const day = index + 1;
      const places = travelIds(day).map(id => travelSpot(id, day)).filter(Boolean);
      const mainPlaces = places.filter(spot => !isOptional(spot.id, day));
      const areas = [...new Set(places.map(spot => spot.area).filter(Boolean))];
      const done = mainPlaces.filter(spot => progress(day)[day]?.[spot.id] === "done").length;
      const skipped = mainPlaces.filter(spot => progress(day)[day]?.[spot.id] === "skipped").length;
      return { day, date, places, mainPlaces, areas, done, skipped };
    });
    const cities = [
      { name: "旭川", areas: ["旭川"], x: 272, y: 106, theme: "city" },
      { name: "小樽", areas: ["小樽"], x: 98, y: 182, theme: "canal" },
      { name: "札幌", areas: ["札幌"], x: 264, y: 238, theme: "city" },
      { name: "登別・室蘭", areas: ["登別", "室蘭"], x: 264, y: 356, theme: "onsen" },
      { name: "洞爺湖", areas: ["洞爺湖", "真狩"], x: 98, y: 302, theme: "lake" },
      { name: "函館", areas: ["函館"], x: 94, y: 424, theme: "harbor" }
    ];
    const overviewMap = `      <section class="journey-overview-map" aria-label="沿途城市索引">
        <div class="winter-map-topline"><span>沿途的冬日風景</span><span>點城市查看第一個相關日</span></div>
        <svg viewBox="0 0 380 480" role="group" aria-label="北海道城市插畫索引，位置非實際地圖">
          ${scenes.defs}<rect width="380" height="480" fill="#dceef1"/>
          <path d="M175 20q40 35 90 21l62 56-13 57 37 58-38 63 8 72-53 15-47-20-38 35-18 61-44 22-71-5-10-41 44-36 16-51-43-42 22-48-16-39 49-53-15-44Z" fill="#f5f3e6" stroke="#b5ceca" stroke-width="2"/>
          <path d="M272 106 264 238 98 182 264 238 264 356 98 302 94 424" fill="none" stroke="#b4bdae" stroke-width="3" stroke-dasharray="4 8" stroke-linecap="round"/>
          ${scenes.icon("pine",184,76,.6)}${scenes.icon("pine",198,161,.5)}${scenes.icon("pine",193,284,.48)}
          ${cities.map(city => {
            const related = days.filter(day => day.areas.some(area => city.areas.some(name => area.includes(name))));
            const first = related[0];
            const selected = related.some(day => day.day === state.selectedDay);
            return `${first ? `<a href="#journey-title" role="button" data-overview-day="${first.day}" aria-label="查看${city.name}，Day ${related.map(day => day.day).join('、')}">` : '<g>'}
              <rect class="journey-map-hit-area" x="${city.x - 65}" y="${city.y - 58}" width="130" height="94" rx="18"/>
              ${scenes.icon(city.theme,city.x,city.y - 17,.58)}
              <g class="winter-city-label${selected ? ' is-selected' : ''}"><rect x="${city.x - 63}" y="${city.y + 10}" width="126" height="36" rx="12"/><text x="${city.x}" y="${city.y + 26}" text-anchor="middle">${city.name}</text><text class="winter-city-days" x="${city.x}" y="${city.y + 39}" text-anchor="middle">${related.length ? 'D' + related.map(day => day.day).join(' · D') : '旅程風景'}</text></g>
            ${first ? '</a>' : '</g>'}`;
          }).join('')}
          <g class="journey-pals-marker" aria-hidden="true">${companions.map((pal,index) => `<image href="${pal.src}" x="${14 + index * 37}" y="36" width="32" height="40"/>`).join('')}</g>
        </svg>
        <p class="journey-map-note">城市位置為插畫示意；日期依目前行程顯示。點選城市可查看相關行程。</p>
      </section>`;
    host.innerHTML = `
      <header class="winter-heading winter-overview-heading"><div><h2 id="journey-overview-title" tabindex="-1">北海道十日總覽</h2><span>12/23–1/1</span></div></header>
      ${window.HOKKAIDO_DEPARTURE_PREP?.html() || ""}
      <div class="journey-overview-days formal-overview-days">${days.map(day => {
        const scene = scenes.days[day.day - 1];
        const featured = highlights(day.mainPlaces);
        return `<button type="button" class="journey-overview-card${day.day === state.selectedDay ? ' is-selected' : ''}" data-overview-day="${day.day}" aria-label="查看 Day ${day.day} ${day.date} 的行程">
          <span class="formal-day-badge"><strong>D${day.day}</strong><span>${day.date}</span></span>
          <span class="formal-day-summary"><strong>${escapeHtml(scene.title)}</strong><span>${escapeHtml(featured.map(spot => shortNames[spot.id] || spot.name.replace(/（.*?）|\(.*?\)/g, '')).join(' → ') || '尚未安排')}${day.mainPlaces.length > featured.length ? ` · 另 ${day.mainPlaces.length - featured.length} 站` : ''}</span></span>
          <span class="formal-day-arrow" aria-hidden="true">›</span>
        </button>`;
      }).join('')}</div>
      <details class="formal-overview-map"><summary>查看旅程地圖</summary>${overviewMap}</details>`;
  }

  function setMode(nextMode) {
    mode = validModes.includes(nextMode) ? nextMode : "edit";
    if (mode !== "travel") pausePlayback();
    try { window.localStorage.setItem(viewKey, mode); } catch { /* This view still works for this visit. */ }
  }

  const mapsHotel = {
    1: "premier-cabin-asahikawa", 2: "apa-sapporo-susukino-ekinishi",
    7: "toya-kohan-tei", 8: "lagent-hakodate-ekimae"
  };
  const mapsPlaces = {
    "new-chitose-airport": ["新千歲機場", "新千歳空港 国内線ターミナル"],
    "nippon-rentacar-new-chitose": ["NIPPON 取車"],
    "premier-cabin-asahikawa": ["旭川飯店"],
    "asahikawa-heiwa-dori": ["買物公園"],
    "aeon-mall-asahikawa-ekimae": ["站前 AEON"],
    "apa-sapporo-susukino-ekinishi": ["札幌 APA", "アパホテル札幌すすきの駅西 南4条西7丁目"],
    "biei-shrine": ["美瑛神社", "美瑛神社 北海道美瑛町"],
    "hinode-park": ["日之出公園", "日の出公園 上富良野町"],
    "kamifurano-mansaku": ["まん作"],
    "ningle-terrace": ["精靈露臺", "新富良野プリンスホテル 駐車場 富良野"],
    "hokkaido-shrine": ["北海道神宮", "北海道神宮 西駐車場 札幌"],
    "teine-shrine": ["手稻神社", "手稲神社 札幌"],
    "sakaimachi-car": ["堺町停車場", "タイムズ小樽堺町第５ 小樽市堺町2"],
    "canal-car": ["運河停車場", "小樽港第1観光駐車場 小樽"],
    "taisho-glass": ["大正硝子館", "大正硝子館 本店 小樽"],
    "otaru-chiikawa": ["吉伊卡哇"],
    "letao-otaru-honten": ["LeTAO"],
    "otaru-meruhen-crossing": ["童話十字路", "メルヘン交差点 小樽"],
    "otaru-gunjo-sui": ["群青・翠"],
    "otaru-tenguyama": ["天狗山山麓站"],
    "otaru-canal": ["小樽運河", "小樽運河 浅草橋街園"],
    "sandria-honten": ["Sandria"],
    "noboribetsu-valley": ["地獄谷停車場", "登別地獄谷 駐車場"],
    "noboribetsu-onsen-street": ["溫泉街"],
    "moiwa-yama": ["藻岩山山麓站"],
    "tanukikoji-shopping-street": ["狸小路", "狸小路商店街 札幌"],
    "nakajima-park": ["中島公園", "中島公園駅 1番出口 札幌"],
    "unagi-nakajima": ["鰻魚飯", "うなぎ仲じま 札幌"],
    "hokkaido-university": ["北海道大學"],
    "shiroi-koibito-park": ["白色戀人公園", "白い恋人パーク 札幌"],
    "tokuju-n-place": ["德壽圓山店"],
    "maruyama-class": ["圓山商場"],
    "toriton-kita8": ["Toriton", "回転寿しトリトン 北8条光星店"],
    "sapporo-beer-museum": ["啤酒博物館", "サッポロビール博物館 札幌"],
    "ario-sapporo": ["Ario", "アリオ札幌"],
    "daimaru-sapporo": ["大丸／寶可夢", "大丸札幌店"],
    "stellar-place": ["Stellar Place","札幌ステラプレイス"],
    "sapporo-pole-town": ["地下街"],
    "kinotoya-bake-pole-town": ["KINOTOYA", "きのとや ポールタウン店 札幌"],
    "3coins-pole-town": ["3COINS", "3COINS 札幌ポールタウン店"],
    "ramen-haruka": ["拉麵悠","札幌ラーメン悠 元祖さっぽろラーメン横丁"],
    "makkari-village": ["真狩村"],
    "silo-observatory": ["SAIRO", "サイロ展望台 洞爺湖"],
    "toyako-lake": ["洞爺湖溫泉街", "洞爺湖温泉 観光情報センター"],
    "toya-kohan-tei": ["湖畔亭", "洞爺湖畔亭 洞爺湖温泉"],
    "d8-luggage-drop": ["寄行李", drivingPlaceOverrides["lagent-hakodate-ekimae"]],
    "d8-car-return": ["還車", "ニッポンレンタカー 函館駅前営業所 函館市若松町22番5号"],
    "lagent-hakodate-ekimae": ["函館飯店"],
    "lucky-pierrot-hakodate-station": ["小丑漢堡"],
    "goryokaku-tower": ["五稜郭塔"],
    "hakodate-shunka-sushi": ["旬花"],
    goryokaku: ["五稜郭公園", "五稜郭公園 正面広場 函館"],
    hachimanzaka: ["八幡坂", "八幡坂 函館市元町"],
    "kanemori-warehouse": ["金森倉庫"],
    "hakodate-mt": ["纜車山麓站"],
    "hakodate-hachimangu": ["函館八幡宮", "函館八幡宮 函館市谷地頭町2-5"],
    "morning-market": ["函館朝市"],
    motomachi: ["元町", "カトリック元町教会 函館"],
    "hokkaido-shikisai-hakodate": ["函館站", "JR函館駅 正面入口"],
    "hakodate-station-airport-bus": ["11 號站牌"],
    "hkd-bus-stop": ["函館機場國內線", "函館空港 国内線ターミナル"],
    "hakodate-airport": ["國際線報到"]
  };

  function googleTripLegs(day, stops) {
    const apa = mapsHotel[2], hakodate = mapsHotel[8];
    const start = [null, null, mapsHotel[1], apa, apa, apa, apa, apa, mapsHotel[7], hakodate, hakodate];
    const end = [null, mapsHotel[1], apa, apa, apa, apa, apa, mapsHotel[7], hakodate, hakodate, null];
    let from = start[day];
    const legs = [];
    const add = (to, mode) => {
      if (from && from !== to) legs.push({from, to, mode});
      from = to;
    };
    const walkZones = {
      "sakaimachi-car": ["taisho-glass","otaru-chiikawa","letao-otaru-honten","otaru-meruhen-crossing","otaru-sakaimachi"],
      "canal-car": ["otaru-canal","otaru-iso","otaru-waraku-sushi"],
      "noboribetsu-valley": ["noboribetsu-onsen-street","noboribetsu-onsen-ichiba","noboribetsu-cafe-denen"]
    };
    let parked = null;
    for (const to of stops) {
      const zone = day === 3 || day === 4 ? Object.keys(walkZones).find(key => walkZones[key].includes(to)) : null;
      if (parked && parked !== zone) { add(parked, "walking"); parked = null; }
      if (zone) {
        if (!parked) { add(zone, "driving"); parked = zone; }
        add(to, "walking");
        continue;
      }
      if (day === 4 && to === "tanukikoji-shopping-street") add(apa, "driving");
      if (day === 9 && to === "hakodate-hachimangu" && from !== hakodate) add(hakodate, "transit");
      if (day === 10 && from === "morning-market") add(hakodate, "walking");
      if (day === 10 && from === "motomachi" && to === "hakodate-station-airport-bus") add(hakodate, "transit");
      let mode = "driving";
      if (day === 1) mode = to === "nippon-rentacar-new-chitose" ? "shuttle" : from === "nippon-rentacar-new-chitose" || from === "new-chitose-airport" || to === "biei-blue" || from === "biei-blue" ? "driving" : "walking";
      if (day === 2 && to === "sapporo-susukino") { add(apa, "driving"); mode = "walking"; }
      if (day === 4 && to === "tanukikoji-shopping-street") mode = "walking";
      if (day === 5 || day === 6) {
        mode = "transit";
        if (from === "nakajima-park" && to === "unagi-nakajima") mode = "walking";
        if (from === "tokuju-n-place" && to === "maruyama-class") mode = "inside";
        if (from === "sapporo-beer-museum" && to === "ario-sapporo") mode = "walking";
        if (["daimaru-sapporo","stellar-place","sapporo-pole-town","kinotoya-bake-pole-town","3coins-pole-town"].includes(from)
          && ["stellar-place","sapporo-pole-town","kinotoya-bake-pole-town","3coins-pole-town","ramen-haruka"].includes(to)) mode = "walking";
      }
      if (day === 8 && !["d8-luggage-drop","d8-car-return"].includes(to)) {
        mode = to === "lucky-pierrot-hakodate-station" || (from === "goryokaku-tower" && to === "hakodate-shunka-sushi") ? "walking" : "transit";
      }
      if (day === 9) mode = to === "hakodate-hachimangu" ? "taxi" : from === hakodate || from === "goryokaku" ? "transit" : "walking";
      if (day === 10) {
        if (to === "hakodate-airport") add("hkd-bus-stop", "transit");
        mode = to === "motomachi" ? "transit" : "walking";
      }
      add(to, mode);
    }
    if (parked) add(parked, "walking");
    if (end[day]) {
      let mode = "driving";
      if ((day === 1 && !["nippon-rentacar-new-chitose","new-chitose-airport","biei-blue"].includes(from)) || from === "sapporo-susukino" || from === "tanukikoji-shopping-street" || (day === 6 && from === "ramen-haruka")) mode = "walking";
      else if ([5,6,8,9].includes(day)) mode = from === "hakodate-hachimangu" ? "taxi" : "transit";
      add(end[day], mode);
    }
    return legs;
  }

  const mapName = id => mapsPlaces[id]?.[0] || travelSpot(id).name;
  const place = id => mapsPlaces[id]?.[1] || drivingPlaceOverrides[id] || [mapName(id), travelSpot(id).area, "北海道"].join(" ");
  const tripUrl = (route, mode) => {
    if (mode === "shuttle") return "https://www.nipponrentacar.co.jp/shop/area/hokkaido/chitoseair.html";
    if (mode === "inside") return "https://www.google.com/maps/search/?" + new URLSearchParams({api:"1",query:place(route.at(-1))});
    const points = route.map(place);
    const params = new URLSearchParams({api:"1", origin:points[0], destination:points.at(-1), travelmode:mode === "taxi" ? "driving" : mode});
    if (points.length > 2) params.set("waypoints", points.slice(1, -1).join("|"));
    return "https://www.google.com/maps/dir/?" + params;
  };

  function maruyamaReturn(stops) {
    const from = stops.at(-1);
    return state.selectedDay === 5 && ["maruyama-class", "tokuju-n-place"].includes(from) ? from : null;
  }

  function maruyamaReturnHtml(ids) {
    if (state.selectedDay !== 5) return "";
    const from = maruyamaReturn(ids.filter(id => statusFor(id) !== "skipped"));
    if (!from) return "";
    const href = tripUrl([from, mapsHotel[2]], "transit");
    return `<section class="gm-return">
      <h3>回飯店 · 圓山 → 札幌 APA</h3>
      <ol>
        <li>從商場 B1 經 6 號通道進入<strong>円山公園站 T06</strong>。</li>
        <li>搭東西線往新さっぽろ，坐 3 站到<strong>大通 T09</strong>。</li>
        <li>轉南北線往真駒内，坐 1 站到<strong>薄野（すすきの）N08</strong>。</li>
        <li>走 4 號出口，右轉步行約 5 分鐘回 APA。</li>
      </ol>
      <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">Google 地圖 · 查回飯店班次 ↗</a>
    </section>`;
  }

  function googleTripHtml(ids, expanded) {
    const day = state.selectedDay;
    const stops = ids.filter(id => statusFor(id) !== "skipped");
    if (!stops.length) return "";
    const legs = googleTripLegs(day, stops);
    const labels = {driving:"自駕", walking:"步行", transit:"大眾運輸", taxi:"計程車", inside:"同棟", shuttle:"接駁"};
    function link(route, mode, label, kind = mode) {
      const title = route.map(mapName).join(" → ");
      return `<a class="gm-${kind}" href="${escapeHtml(tripUrl(route, mode))}" data-mode="${mode}" target="_blank" rel="noopener noreferrer"><span>${label}</span><strong>${escapeHtml(title)}</strong><b aria-hidden="true">↗</b></a>`;
    }
    const previews = [];
    // 每段從上一段終點繼續，最多三個途經點，並保留 URL 長度餘裕。
    function preview(points, mode, label) {
      let start = 0;
      while (start < points.length - 1) {
        let end = Math.min(start + 4, points.length - 1);
        while (end > start + 1 && tripUrl(points.slice(start, end + 1), mode).length > 2048) end--;
        previews.push(link(points.slice(start, end + 1), mode, label, "overview"));
        start = end;
      }
    }
    const mixed = [5,6,8,9,10].includes(day);
    if (mixed) {
      const points = [legs[0]?.from, ...legs.filter(leg => leg.mode !== "inside" && leg.to !== "hkd-bus-stop").map(leg => leg.to)];
      const evening = day === 9 ? points.indexOf("hakodate-hachimangu") : -1;
      const carReturn = day === 8 ? points.indexOf("d8-car-return") : -1;
      const returnFrom = maruyamaReturn(stops);
      if (returnFrom) {
        preview(points.slice(0, -1), "driving", "總覽");
        preview([returnFrom, mapsHotel[2]], "transit", "回飯店");
      } else if (carReturn > 0) {
        preview(points.slice(0, carReturn + 1), "driving", "自駕");
        preview(points.slice(carReturn), "driving", "市區");
      } else if (evening >= 2) {
        preview(points.slice(0, evening - 1), "driving", "白天");
        preview(points.slice(evening - 2), "driving", "晚上");
      } else {
        preview(points, "driving", "總覽");
      }
    } else {
      for (let i = 0; i < legs.length;) {
        const {from, mode} = legs[i];
        const points = [from];
        while (i < legs.length && legs[i].mode === mode) points.push(legs[i++].to);
        if (mode === "shuttle") {
          previews.push(link(points, mode, "接駁", "overview"));
          continue;
        }
        let label = labels[mode];
        if (day === 3) {
          if (mode === "driving") {
            label = from === mapsHotel[2] ? "上午自駕" : points.at(-1) === mapsHotel[2] ? "晚間返程" : "傍晚自駕";
          } else if (from === "sakaimachi-car") {
            label = "堺町散步";
            // 超過手機途經點上限時，保留回停車場的單段連結。
            if (points.length > 5 && points.at(-1) === from) points.pop();
          } else if (from === "canal-car") label = "運河散步";
        }
        preview(points, mode, label);
      }
    }
    if (!legs.length) return "";
    const hint = day === 3 ? "散步後回原停車場取車。回程步行可展開下方路段。" : mixed ? "多站圖用車行道路示意順序，實際搭車請選下方路段。" : day === 1 ? "點接駁查看租車櫃台與乘車位置。" : "依序開啟各段。停車點供參考，請以實際停車位置為準。";
    const rows = legs.map(({from,to,mode}) => link([from,to],mode,
      day === 10 && to === "hkd-bus-stop" ? "機場巴士" : labels[mode]));
    const intro = previews.length ? `<p class="gm-tip">${hint}</p>${previews.join("")}` : "";
    return `<details class="gm-trip" ${expanded ? "open" : ""}>
      <summary><svg width="19" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Google 地圖<small>${previews.length} 段路線</small></summary>
      <div>${intro}
      <details class="gm-legs"><summary>查看每一段（${legs.length}）</summary><p>從列出的起點查路線。班次依開啟時間顯示。</p>
      ${rows.join("")}</details></div></details>`;
  }

  function renderJourney() {
    workspace.classList.toggle("is-travel", mode !== "edit");
    workspace.classList.toggle("is-overview", mode === "overview");
    document.body.classList.toggle("travel-view-active", mode !== "edit");
    document.body.classList.add("winter-view-active");
    document.body.classList.toggle("winter-edit-active", mode === "edit");
    document.body.classList.toggle("winter-travel-active", mode === "travel");
    host.hidden = mode === "edit";
    host.setAttribute("aria-label", mode === "overview" ? "十日行程總覽" : "旅途中行程");
    switchButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.plannerView === mode)));
    refreshDayNavigation();
    if (typeof refreshCompleteSchedule === "function") refreshCompleteSchedule();
    if (host.hidden) return;
    if (mode === "overview") { renderOverview(); return; }

    const context = `${progressKey()}|${state.selectedDay}`;
    if (progressContext !== context) { feedback = ""; undoProgress = null; }
    const sameDay = progressContext === context;
    progressContext = context;
    const openDetails = new Set(Array.from(host.querySelectorAll("details[data-journey-details][open]")).map((item) => item.dataset.journeyDetails));
    const mapsExpanded = sameDay && host.querySelector(".gm-trip")?.open;
    const mapOpen = sameDay && (host.querySelector(".winter-route-details")?.open ?? false);
    const optionalOpen = sameDay && (host.querySelector(".journey-optional")?.open ?? false);
    const ids = travelIds().filter((id) => travelSpot(id));
    const mainIds = ids.filter((id) => !isOptional(id));
    const optionalIds = ids.filter(id => isOptional(id));
    const nextPlayback = createPlayback(mainIds);
    const newPlaybackContext = `${context}|${nextPlayback.stops.map(stop => `${stop.id}:${stop.start}:${stop.end}`).join(",")}|${nextPlayback.timed}`;
    if (newPlaybackContext !== playbackContext) {
      pausePlayback();
      previewPosition = null;
      inspectMapStop = false;
      playbackContext = newPlaybackContext;
    }
    playback = nextPlayback;
    focusedCardKey = "";
    const doneCount = mainIds.filter((id) => statusFor(id) === "done").length;
    const skippedCount = mainIds.filter((id) => statusFor(id) === "skipped").length;
    const nextIndex = mainIds.findIndex(id => statusFor(id) === "pending");
    const meal = mainIds.length ? nextMealChoice(mainIds, nextIndex < 0 ? mainIds.length : nextIndex) : null;
    pendingMeal = meal;
    const nextId = meal ? null : mainIds[nextIndex];

    const scene = scenes.days[state.selectedDay - 1];
    const areas = [...new Set(ids.map(id => travelSpot(id).area).filter(Boolean))];
    const weekday = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"][new Date(Date.UTC(2026, 11, 22 + state.selectedDay)).getUTCDay()];
    host.innerHTML = `
      <header class="winter-heading"><div><h2 id="journey-title" tabindex="-1">Day ${state.selectedDay} · ${scene.title}</h2><span>${escapeHtml(areas.join(" → ") || "尚未安排路線")}</span></div><div class="winter-date"><strong>${tripDates[state.selectedDay - 1].replace("/", ".")}</strong><span>${weekday} · 日本時間</span></div></header>
      ${airportBusQuickInfoHtml(ids)}
      ${dayFlightHtml(state.selectedDay, "journey")}
      ${routeChoiceHtml()}
      ${typeof dayWeatherSwapHtml === "function" ? dayWeatherSwapHtml() : ""}
      <section class="journey-next-card winter-focus-card" aria-labelledby="journey-next-title"></section>
      <div class="journey-feedback" role="status" aria-live="polite" ${feedback ? "" : "hidden"}><span>${escapeHtml(feedback)}</span>${undoProgress ? `<button type="button" class="small-button" data-journey-undo>復原剛才操作</button>` : ""}</div>
      ${dayDepartures[state.selectedDay] ? `<details class="formal-departure"><summary>出發：${escapeHtml(dayDepartures[state.selectedDay].name)}</summary>${stationRouteActive() ? `<p>${escapeHtml(playback.origin.departure.note)}</p>` : dayDepartureHtml(state.selectedDay)}</details>` : ""}
      ${mainIds.length ? `<div class="winter-day-progress">
        <span><strong>已完成 ${doneCount} / ${mainIds.length} 站</strong>${skippedCount ? ` · 略過 ${skippedCount}` : ""}</span>
        <progress aria-label="今日完成站數" value="${doneCount}" max="${mainIds.length}"></progress>
        <small>進度只存這台裝置</small>
        <a class="winter-route-shortcut" href="#day-route-map" data-open-route-map>路線地圖 <span aria-hidden="true">↓</span></a>
      </div>` : ""}
      ${googleTripHtml(mainIds, mapsExpanded)}
      ${timingNoticeHtml()}
      ${mainIds.length ? `<section class="journey-timeline-section"><h3>今天這樣走</h3><ol class="journey-timeline">${timelineHtml(mainIds, nextId)}</ol></section>` : ""}
      ${maruyamaReturnHtml(mainIds)}
      ${mainIds.length ? `<details class="winter-route-details" id="day-route-map"><summary>路線地圖與播放</summary>${mapHtml(mainIds, nextId)}</details>` : ""}
      ${optionalIds.length ? `<details class="journey-optional"><summary>有空再去 <span>${optionalIds.length} 個彈性選項</span></summary><p>隨體力與天候安排，晚到就留給下次。</p><ol class="journey-timeline">${optionalIds.map((id, index) => stopHtml(id, index, null)).join("")}</ol></details>` : ""}
      <p class="winter-footnote">時間可依天候與現場情況調整。</p>`;

    host.querySelectorAll("details[data-journey-details]").forEach((item) => { item.open = openDetails.has(item.dataset.journeyDetails); });
    const map = host.querySelector(".winter-route-details");
    if (map?.matches("details")) map.open = mapOpen;
    const optional = host.querySelector(".journey-optional");
    if (optional) optional.open = optionalOpen;
    if ([2, 3, 5].includes(state.selectedDay)) {
      bindDayOptionButtons(host, state.selectedDay, dayOptionalSpots[state.selectedDay], id => {
        if (meal?.options.includes(id)) host.querySelector("#journey-next-title")?.focus();
      });
    }
    const flightPanel = host.querySelector(".day-flight-panel");
    if (flightPanel) bindDisclosures(flightPanel);
    if (mainIds.length) paintPlayback();
    else host.querySelector(".journey-next-card").innerHTML = focusCardHtml(null);
  }

  switchButtons.forEach((button) => button.addEventListener("click", () => {
    button.closest("details")?.removeAttribute("open");
    setMode(button.dataset.plannerView);
    renderJourney();
    document.getElementById("trip-title")?.focus();
  }));

  const menu = document.getElementById("planner-menu");
  const scheduleDialog = document.getElementById("complete-schedule-dialog");
  const scheduleContent = document.getElementById("complete-schedule-content");
  const scheduleTrigger = document.getElementById("open-complete-schedule");
  let scheduleContext = "";
  function refreshCompleteSchedule() {
    if (!scheduleDialog?.open) return;
    const station = mode !== "edit" && stationRouteActive();
    const context = `${state.selectedDay}|${station}|${JSON.stringify(state.plan[state.selectedDay])}`;
    if (context === scheduleContext) return;
    scheduleContext = context;
    document.getElementById("complete-schedule-title").textContent = `Day ${state.selectedDay} · 完整時間表`;
    scheduleContent.innerHTML = completeScheduleHtml(state.selectedDay, {station});
    const mainTable = scheduleContent.querySelector(".day-schedule");
    if (mainTable) mainTable.open = true;
    const scroll = scheduleDialog.querySelector(".complete-schedule-scroll");
    if (scroll) scroll.scrollTop = 0;
  }
  scheduleTrigger?.addEventListener("click", () => {
    if (!scheduleDialog || scheduleDialog.open) return;
    pausePlayback();
    if (menu) menu.open = false;
    scheduleContext = "";
    scheduleDialog.showModal();
    document.body.classList.add("complete-schedule-open");
    refreshCompleteSchedule();
  });
  document.getElementById("close-complete-schedule")?.addEventListener("click", () => scheduleDialog.close());
  scheduleDialog?.addEventListener("close", () => {
    document.body.classList.remove("complete-schedule-open");
    menu?.querySelector("summary")?.focus({preventScroll: true});
  });
  scheduleDialog?.addEventListener("click", event => {
    if (event.target !== scheduleDialog) return;
    const box = scheduleDialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) scheduleDialog.close();
  });
  document.addEventListener("click", event => {
    if (menu?.open && (!menu.contains(event.target) || event.target.closest("a"))) menu.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu?.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });

  function focusJourneyHeading(preserveScroll = false) {
    const title = host.querySelector("#journey-title");
    const showBus = state.selectedDay === 10 && window.matchMedia("(max-width: 640px)").matches;
    title?.focus({ preventScroll: preserveScroll || showBus });
    if (showBus) title?.scrollIntoView({ block: "start", behavior: "auto" });
  }

  document.getElementById("day-tabs")?.addEventListener("click", (event) => {
    if (mode === "travel" && event.target.closest("[data-day]")) focusJourneyHeading();
  });

  host.addEventListener("toggle", (event) => {
    if (event.target.matches(".winter-route-details") && !event.target.open) {
      pausePlayback();
      inspectMapStop = false;
      previewPosition = null;
      paintPlayback();
    }
  }, true);

  host.addEventListener("click", (event) => {
    const target = event.target;
    if (target.closest("[data-open-journey-meal]")) {
      const options = pendingMeal && host.querySelector(`[data-journey-meal="${pendingMeal.meal}"] > details`);
      if (options) {
        options.open = true;
        options.querySelector("summary")?.focus();
        options.scrollIntoView({ block: "center" });
      }
      return;
    }
    const weatherButton = target.closest("[data-weather-swap-mode]");
    if (weatherButton) { applyDayWeatherSwap(weatherButton.dataset.weatherSwapMode); return; }
    const routeButton = target.closest("[data-day-ten-route]");
    if (routeButton) {
      if (state.selectedDay !== 10 || !["main", "station"].includes(routeButton.dataset.dayTenRoute)) return;
      if (routeButton.dataset.dayTenRoute === "station" && !travelTools.stationSupported(state.plan[10] || [])) return;
      try { window.localStorage.setItem(dayTenRouteKey(), routeButton.dataset.dayTenRoute); }
      catch { feedback = "此裝置無法保存路線選擇，請確認瀏覽器允許儲存。"; renderJourney(); return; }
      pausePlayback(); inspectMapStop = false; previewPosition = null; undoProgress = null;
      renderJourney();
      focusJourneyHeading(true);
      return;
    }
    const infoButton = target.closest("[data-winter-info]");
    if (infoButton) {
      const panel = host.querySelector("#winter-focus-info");
      panel.hidden = !panel.hidden;
      infoButton.setAttribute("aria-expanded", String(!panel.hidden));
      infoButton.textContent = panel.hidden ? "查看詳情 ⌄" : "收起詳情 ⌃";
      return;
    }
    const overviewDay = target.closest("[data-overview-day]");
    if (overviewDay) {
      event.preventDefault();
      const day = Number(overviewDay.dataset.overviewDay);
      if (!Number.isInteger(day) || day < 1 || day > tripDates.length) return;
      state.selectedDay = day;
      state.summaryMode = "day";
      setMode("travel");
      render();
      focusJourneyHeading();
      return;
    }
    if (target.closest("[data-open-route-map]")) {
      const map = host.querySelector("#day-route-map");
      if (!map) return;
      event.preventDefault();
      map.open = true;
      map.querySelector("summary")?.focus({ preventScroll: true });
      map.scrollIntoView({ block: "start", behavior: "auto" });
      return;
    }
    const preview = target.closest("[data-preview-stop]");
    if (preview) {
      if (preview.dataset.previewFrom !== "timeline") {
        event.preventDefault();
        previewStop(preview.dataset.previewStop);
      }
      return;
    }
    if (target.closest("[data-player-details]")) {
      const selected = playbackPosition();
      if (!selected) return;
      pausePlayback();
      inspectMapStop = true;
      previewPosition = selected.position;
      paintPlayback();
      host.querySelector("#journey-next-title")?.focus();
      return;
    }
    if (target.closest("[data-player-toggle]")) {
      if (playing) pausePlayback();
      else {
        const current = playbackPosition();
        if (!current) return;
        inspectMapStop = false;
        previewPosition = current.position >= playback.max ? playback.min : current.position;
        playing = true;
        previousFrameTime = null;
        animationFrame = window.requestAnimationFrame(animatePlayback);
      }
      paintPlayback();
      return;
    }
    if (target.closest("[data-player-speed]")) {
      speedIndex = (speedIndex + 1) % speeds.length;
      paintPlayback();
      return;
    }
    const returnButton = target.closest("[data-player-return]");
    if (returnButton) {
      pausePlayback();
      inspectMapStop = false;
      previewPosition = null;
      paintPlayback();
      if (!returnButton.hasAttribute("data-map-reset")) host.querySelector("#journey-next-title")?.focus({ preventScroll: true });
      return;
    }
    const undo = target.closest("[data-journey-undo]") ? undoProgress : null;
    const button = target.closest("[data-journey-status]");
    if (!button && !undo) return;
    if (undo && (undo.day !== state.selectedDay || undo.key !== progressKey())) return;
    const id = undo ? undo.id : button.dataset.journeyId;
    const status = undo ? undo.status : button.dataset.journeyStatus;
    const meal = mealChoicesByDay[state.selectedDay]?.find(choice => choice.id === id);
    if (meal ? !undo && (pendingMeal?.id !== id || status !== "skipped")
      : !travelIds().includes(id) || !["pending", "done", "skipped"].includes(status)) return;
    pausePlayback();
    inspectMapStop = false;
    previewPosition = null;
    const saved = progress();
    saved[state.selectedDay] ||= {};
    undoProgress = undo ? null : { day: state.selectedDay, key: progressKey(), id, status: saved[state.selectedDay][id] || "pending" };
    if (status === "pending") delete saved[state.selectedDay][id];
    else saved[state.selectedDay][id] = status;
    feedback = `「${meal?.title || travelSpot(id).name}」${status === "done" ? "已完成" : status === "skipped" ? "已略過" : "已改回待出發"}。`;
    try {
      window.localStorage.setItem(progressKey(), JSON.stringify(saved));
    } catch {
      feedback += " 此裝置無法儲存進度，重新整理後可能遺失。";
    }
    renderJourney();
    host.querySelector(meal ? "#journey-next-title" : "#journey-title")?.focus({ preventScroll: true });
  });

  host.addEventListener("input", (event) => {
    if (!event.target.matches("[data-player-slider]")) return;
    pausePlayback();
    inspectMapStop = false;
    previewPosition = Number(event.target.value);
    paintPlayback();
  });

  host.addEventListener("keydown", (event) => {
    if (event.key !== " " || !event.target.matches("a[data-preview-stop], a[data-overview-day]")) return;
    event.preventDefault();
    event.target.click();
  });

  window.addEventListener("storage", (event) => {
    if (event.key === dayTenRouteKey()) { renderJourney(); return; }
    if (event.key === progressKey() || event.key === null) {
      if (event.key === null) progressCache.clear();
      else progressCache.delete(progressKey());
      renderJourney();
    }
  });

  window.setInterval(() => {
    const clock = host.querySelector("[data-japan-clock]");
    if (clock) clock.textContent = japanClock();
  }, 60000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { pausePlayback(); paintPlayback(); }
  });
  function printableDay(day) {
    const station = stationRouteActive(day);
    const applicable = station || isDayTimingDraftApplicable(day);
    const ids = travelIds(day);
    const main = [];
    const optional = [];
    ids.forEach(id => {
      const spot = travelSpot(id, day);
      if (!spot) return;
      const timing = travelTiming(id, day);
      const context = journeyTransportContext(id, day);
      const guide = getStopTransport(day, context.index, id, context.skipNakajimaPark, context.previous);
      const isOptionalStop = isOptional(id, day);
      const navigation = navigationFor(id, day);
      (isOptionalStop ? optional : main).push({
        id, name: spot.name, time: timing?.time,
        note: timing ? summaryText(spot, day) : spot.best,
        transport: guide?.summary,
        navigation,
        optional: isOptionalStop
      });
    });
    const choices = (mealChoicesByDay[day] || []).filter(choice =>
      !ids.some(id => choice.options.includes(id)) && choice.insertionIndex(main.map(stop => stop.id), day) >= 0);
    return { main, optional, choices, applicable, station };
  }

  window.HOKKAIDO_JOURNEY = { render: renderJourney, printableDay };
  renderJourney();
})();
