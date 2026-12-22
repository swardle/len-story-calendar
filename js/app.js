/* ==========================================================================
   Len's Story Calendar — Application State & DOM Rendering
   ========================================================================== */

(function () {
  const Data = window.CalendarData;
  const Art = window.CalendarArt;
  const AudioMgr = window.CalendarAudio;

  const WEEKDAY_BG = ['bg-day-red', 'bg-day-green', 'bg-day-cream'];
  const MOMENT_ICON_MAP = {
    morning: Art.UI_ICONS.sun,
    daytime: Art.UI_ICONS.star,
    afternoon: Art.UI_ICONS.bookOpen,
    evening: Art.UI_ICONS.phone,
    night: Art.UI_ICONS.moon,
  };

  const rootEl = document.getElementById('app');

  const initialToday = new Date();
  const state = {
    lang: loadSavedLang(),
    today: initialToday,
    selectedMonthId: Data.getDefaultMonthId(initialToday),
    selectedDay: null,
    playback: { step: 0, done: false, silent: false, run: 0 },
  };

  let lastSfxKey = '';
  let renderedView = null;
  let renderedMonthId = null;
  let renderedDay = null;
  let renderedLang = null;
  let hasHistoryEntry = false;

  const baseUrl = window.location.pathname + window.location.search;

  // Allow deep-linking to a month via hash like #2027-01
  const initHash = window.location.hash.replace(/^#/, '');
  if (Data.MONTHS.some((m) => m.id === initHash)) {
    state.selectedMonthId = initHash;
  }

  // Tag initial history entry so Android / browser / trackpad Back returns to Calendar
  try {
    window.history.replaceState(
      { view: 'calendar', monthId: state.selectedMonthId },
      '',
      `${baseUrl}#${state.selectedMonthId}`
    );
  } catch (_) {
    // Ignore history restrictions on file://
  }

  const player = AudioMgr.createStoryPlayer((nextPlayback) => {
    state.playback = nextPlayback;
    if (state.selectedDay !== null) {
      updateStoryPlaybackUI();
    }
  });

  function loadSavedLang() {
    try {
      return window.localStorage.getItem(Data.LANG_STORAGE_KEY) === 'ja' ? 'ja' : 'en';
    } catch (_) {
      return 'en';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(Data.LANG_STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in private mode
    }
  }

  function getStepMomentKey(stepObj, idx, totalSteps) {
    if (stepObj && stepObj.moment) return stepObj.moment;
    if (idx === 0) return 'morning';
    if (idx === totalSteps - 1) return 'night';
    return 'daytime';
  }

  /* ------------------------------------------------------------------------
     Actions
     ------------------------------------------------------------------------ */

  function selectMonth(monthId, { silent = false } = {}) {
    if (!monthId || monthId === state.selectedMonthId) return;
    if (!Data.MONTHS.some((m) => m.id === monthId)) return;
    if (!silent) {
      AudioMgr.unlockAudio();
      AudioMgr.playSfx('tap');
    }
    state.selectedMonthId = monthId;
    try {
      window.history.replaceState(
        { view: 'calendar', monthId },
        '',
        `${baseUrl}#${monthId}`
      );
    } catch (_) {
      // Ignore history restrictions
    }
    render();
  }

  function openDay(day, { monthId = state.selectedMonthId, fromHistory = false } = {}) {
    AudioMgr.unlockAudio();
    const wasInCalendar = state.selectedDay === null;
    state.selectedMonthId = monthId;
    state.selectedDay = day;
    lastSfxKey = '';

    const hash = `#${monthId}-${String(day).padStart(2, '0')}`;
    if (fromHistory) {
      hasHistoryEntry = true;
    } else if (wasInCalendar) {
      try {
        window.history.pushState({ view: 'day', monthId, day }, '', `${baseUrl}${hash}`);
        hasHistoryEntry = true;
      } catch (_) {
        hasHistoryEntry = false;
      }
    } else {
      try {
        window.history.replaceState({ view: 'day', monthId, day }, '', `${baseUrl}${hash}`);
      } catch (_) {
        // Ignore history restrictions
      }
    }

    const plan = Data.getDayPlan(day, monthId);
    renderStoryShell();
    player.start(plan.audio, state.lang, plan.steps.map((s) => s.text[state.lang]));
  }

  function closeDayView() {
    player.stop();
    state.selectedDay = null;
    lastSfxKey = '';
    render();
  }

  function goBack() {
    player.stop();
    AudioMgr.playSfx('tap');
    if (hasHistoryEntry) {
      hasHistoryEntry = false;
      window.history.back();
    } else {
      closeDayView();
    }
  }

  function replayDay() {
    if (state.selectedDay === null) return;
    AudioMgr.unlockAudio();
    const plan = Data.getDayPlan(state.selectedDay, state.selectedMonthId);
    player.start(plan.audio, state.lang, plan.steps.map((s) => s.text[state.lang]));
  }

  function nextDay() {
    if (state.selectedDay === null) return;
    const adj = Data.getAdjacentDay(state.selectedMonthId, state.selectedDay, 1);
    if (!adj) return;
    openDay(adj.day, { monthId: adj.monthId });
  }

  function prevDay() {
    if (state.selectedDay === null) return;
    const adj = Data.getAdjacentDay(state.selectedMonthId, state.selectedDay, -1);
    if (!adj) return;
    openDay(adj.day, { monthId: adj.monthId });
  }

  function setLang(newLang) {
    AudioMgr.unlockAudio();
    state.lang = newLang;
    saveLang(newLang);
    if (state.selectedDay === null) {
      AudioMgr.playSfx('tap');
      render();
    } else {
      lastSfxKey = '';
      const plan = Data.getDayPlan(state.selectedDay, state.selectedMonthId);
      renderStoryShell();
      player.start(plan.audio, newLang, plan.steps.map((s) => s.text[newLang]));
    }
  }

  /* ------------------------------------------------------------------------
     Shared UI Builders
     ------------------------------------------------------------------------ */

  function renderLangToggle(extraClass = '') {
    const cls = extraClass ? `lang-toggle ${extraClass}` : 'lang-toggle';
    const buttons = ['en', 'ja']
      .map((code) => {
        const active = state.lang === code;
        const label = Data.I18N[code].langName;
        return `<button
          type="button"
          class="lang-btn ${active ? 'lang-btn--active' : 'lang-btn--inactive'}"
          data-action="lang"
          data-lang="${code}"
          aria-pressed="${active}"
          aria-label="${Art.esc(label)}"
        >${Art.renderFlag(code)}</button>`;
      })
      .join('');
    return `<div class="${cls}" role="group" aria-label="Language">${buttons}</div>`;
  }

  /* ------------------------------------------------------------------------
     Calendar View
     ------------------------------------------------------------------------ */

  function renderCountdownCell() {
    const t = Data.I18N[state.lang];
    const sleeps = Data.getSleepsUntilChristmas(state.today);
    let textHtml = '';
    if (sleeps !== null && sleeps > 0) {
      const label = t.sleeps(sleeps).replace(String(sleeps), '').trim();
      textHtml = `<p class="countdown-text">
        <span class="countdown-num">${sleeps}</span>
        <span class="countdown-label">${Art.esc(label)}</span>
      </p>`;
    } else if (sleeps === 0) {
      textHtml = `<p class="countdown-xmas">${Art.esc(t.merryChristmas)}</p>`;
    }

    return `<div class="grid-cell countdown-cell" data-testid="countdown">
      ${Art.renderCountdownTree()}
      ${textHtml}
    </div>`;
  }

  function renderDayCell(day, monthId) {
    const plan = Data.getDayPlan(day, monthId);
    const t = Data.I18N[state.lang];
    const status = Data.getDayStatus(day, state.today, monthId);
    const weekday = Data.getWeekdayIndex(day, monthId); // 0=Mon..4=Fri, 5=Sat, 6=Sun
    const hasIcons = plan.icons.length > 0;
    const placeName = Data.getPlaceName(state.lang, plan.sleep);
    const isJanuary = monthId === '2027-01';
    const showSleepBadge = !isJanuary || !hasIcons;

    const ariaLabel = `${t.openDay(day, monthId)}${status === 'today' ? `, ${t.today}` : ''}. ${t.sleepAt}: ${placeName}`;

    const btnClasses = ['grid-cell', 'day-btn'];
    if (weekday === 0 && isJanuary && hasIcons) btnClasses.push('day-btn--mon');
    else if (weekday === 4) btnClasses.push('day-btn--fri');
    else if (weekday === 5) btnClasses.push('day-btn--sat');
    else if (weekday === 6) btnClasses.push('day-btn--sun');
    if (plan.party) btnClasses.push('day-btn--party');
    else if (plan.special) btnClasses.push('day-btn--xmas');
    else if (hasIcons) {
      btnClasses.push('day-btn--plan');
      if (monthId === '2026-12') btnClasses.push('day-btn--dec-plan');
    }
    if (status === 'today') btnClasses.push('day-btn--today', 'a-today');

    const iconsHtml = plan.icons
      .map((id) => Art.renderCellIcon(id, plan.special ? 'cell-icon cell-icon--special' : 'cell-icon'))
      .join('');

    const sleepHtml = showSleepBadge
      ? Art.renderSleepBadge(plan.sleep, hasIcons ? 'cell-sleep' : 'cell-sleep cell-sleep--quiet')
      : '';

    let badgeHtml = '';
    if (status === 'today') {
      badgeHtml = Art.renderTodayStar();
    } else if (status === 'past') {
      badgeHtml = `<span class="done-sticker" data-testid="done-sticker">
        ${Art.UI_ICONS.check(4)}
        <span class="sr-only">${Art.esc(t.done)}</span>
      </span>`;
    }

    const artRowClasses = ['day-art-row'];
    if (status === 'past') artRowClasses.push('day-art-row--past');
    if (!showSleepBadge) artRowClasses.push('day-art-row--icons-only');
    if (isJanuary && !hasIcons) artRowClasses.push('day-art-row--home-only');

    return `<button
      type="button"
      class="${btnClasses.join(' ')}"
      data-action="open-day"
      data-day="${day}"
      aria-label="${Art.esc(ariaLabel)}"
      ${status === 'today' ? 'aria-current="date"' : ''}
    >
      <span class="day-num${status === 'past' ? ' day-num--past' : ''}">${day}</span>
      <span class="${artRowClasses.join(' ')}">
        <span class="day-icons">${iconsHtml}</span>
        ${sleepHtml}
      </span>
      ${badgeHtml}
    </button>`;
  }

  function renderCalendarView() {
    const monthInfo = Data.getMonth(state.selectedMonthId);
    const monthId = monthInfo.id;
    const theme = monthInfo.theme;
    const t = Data.I18N[state.lang];
    const weeks = Data.getCalendarWeeks(monthId);
    const prevMonthId = Data.getAdjacentMonthId(monthId, -1);
    const nextMonthId = Data.getAdjacentMonthId(monthId, 1);

    const weekdaysHtml = t.weekdays
      .map((name, i) => {
        let bgClass = WEEKDAY_BG[i % 3];
        if (theme === 'january') {
          if (i === 5) bgClass = 'bg-day-sat';
          else if (i === 6) bgClass = 'bg-day-sun';
          else bgClass = 'bg-day-weekday';
        }
        const extra = i === 4 ? ' weekday-cell--fri' : '';
        return `<div class="weekday-cell ${bgClass}${extra}">${Art.esc(name)}</div>`;
      })
      .join('');

    let langTogglePlaced = false;

    const gridCellsHtml = weeks
      .map((week, weekIdx) => {
        const firstDayIdx = week.findIndex((d) => d !== null);
        const leadCount = firstDayIdx === -1 ? 0 : firstDayIdx;
        const totalNulls = week.filter((d) => d === null).length;
        const tailCount = totalNulls - leadCount;

        let html = '';
        if (leadCount > 0) {
          if (theme === 'december' && weekIdx === 0) {
            html += renderCountdownCell();
            for (let i = 1; i < leadCount; i++) {
              html += `<div class="grid-cell"></div>`;
            }
          } else if (theme === 'january' && weekIdx === 0) {
            langTogglePlaced = true;
            html += `<div class="grid-cell lead-cell" style="grid-column: span ${leadCount}">
              ${Art.renderJanuaryLeadArt()}
              ${renderLangToggle('lang-toggle--grow')}
            </div>`;
          } else {
            for (let i = 0; i < leadCount; i++) {
              html += `<div class="grid-cell"></div>`;
            }
          }
        }

        for (const day of week) {
          if (day !== null) {
            html += renderDayCell(day, monthId);
          }
        }

        if (tailCount > 0) {
          const includeToggle = !langTogglePlaced;
          if (includeToggle) langTogglePlaced = true;
          html += `<div class="grid-cell tail-cell" style="grid-column: span ${tailCount}">
            ${includeToggle ? renderLangToggle('lang-toggle--grow') : ''}
            ${tailCount > 1 && theme === 'december' ? Art.renderTailGifts() : ''}
          </div>`;
        }
        return html;
      })
      .join('');

    const prevMonthBtn = prevMonthId
      ? `<button
          type="button"
          class="month-nav-btn"
          data-action="prev-month"
          aria-label="${Art.esc(t.monthLabel(prevMonthId))}"
          title="${Art.esc(t.monthLabel(prevMonthId))}"
        >${Art.UI_ICONS.chevronLeft(2.75)}</button>`
      : `<span class="month-nav-spacer" aria-hidden="true"></span>`;

    const nextMonthBtn = nextMonthId
      ? `<button
          type="button"
          class="month-nav-btn"
          data-action="next-month"
          aria-label="${Art.esc(t.monthLabel(nextMonthId))}"
          title="${Art.esc(t.monthLabel(nextMonthId))}"
        >${Art.UI_ICONS.chevronRight(2.75)}</button>`
      : `<span class="month-nav-spacer" aria-hidden="true"></span>`;

    const monthName = (t.months && t.months[monthId]) || t.month;

    rootEl.innerHTML = `<main class="calendar-shell">
      <header class="cal-header cal-header--${theme}">
        ${Art.renderHeaderDecor(theme)}
        ${Art.renderHeaderLeft(theme)}
        <div class="cal-header-center">
          ${prevMonthBtn}
          <div class="cal-header-title">
            <h1>${Art.esc(monthName)}</h1>
            <p>${monthInfo.year}</p>
          </div>
          ${nextMonthBtn}
        </div>
        ${Art.renderHeaderRight(theme)}
      </header>
      <div class="weekday-row">${weekdaysHtml}</div>
      <div class="calendar-grid" style="grid-template-rows: repeat(${weeks.length}, minmax(0, 1fr))">
        ${gridCellsHtml}
      </div>
    </main>`;

    renderedView = 'calendar';
    renderedMonthId = monthId;
    renderedDay = null;
    renderedLang = state.lang;
  }

  /* ------------------------------------------------------------------------
     Day Story View
     ------------------------------------------------------------------------ */

  function renderStoryShell() {
    const monthId = state.selectedMonthId;
    const day = state.selectedDay;
    const t = Data.I18N[state.lang];
    const plan = Data.getDayPlan(day, monthId);
    const weekday = t.weekdays[Data.getWeekdayIndex(day, monthId)];
    const hasNextDay = Boolean(Data.getAdjacentDay(monthId, day, 1));

    const momentLabels = [];
    const dotsHtml = plan.steps
      .map((stepObj, idx) => {
        const momentKey = getStepMomentKey(stepObj, idx, plan.steps.length);
        const iconFn = MOMENT_ICON_MAP[momentKey] || Art.UI_ICONS.star;
        const label = (t.momentLabels && t.momentLabels[momentKey]) || t.moments[idx] || '';
        momentLabels.push(label);
        return `<li>
          <button
            type="button"
            class="moment-dot"
            data-action="jump-step"
            data-step="${idx}"
            aria-label="${Art.esc(label)}"
          >${iconFn(2)}</button>
        </li>`;
      })
      .join('');

    const nextBtnHtml = hasNextDay
      ? `<button type="button" class="pill-btn pill-btn--secondary" data-action="next">
           <span>${Art.esc(t.tomorrow)}</span>
           ${Art.UI_ICONS.arrowRight(2)}
         </button>`
      : `<span class="pill-spacer"></span>`;

    rootEl.innerHTML = `<main class="story-shell a-fade-in" data-testid="day-scene">
      <div class="story-topbar">
        <button type="button" class="pill-btn pill-btn--card" data-action="back">
          ${Art.UI_ICONS.calendarDays(2)}
          <span>${Art.esc(t.back)}</span>
        </button>

        <div class="story-meta">
          <p class="story-date" aria-label="${Art.esc(t.openDay(day, monthId))}">
            <span class="story-date-num">${day}</span>
            <span class="story-date-weekday">${Art.esc(weekday)}</span>
          </p>
          <ol class="moment-list" aria-label="${Art.esc(momentLabels.join(', '))}">
            ${dotsHtml}
          </ol>
        </div>

        ${renderLangToggle()}
      </div>

      <div class="story-stage-wrap" id="story-stage-wrap"></div>

      <div class="story-bottombar">
        <button type="button" class="pill-btn pill-btn--accent" id="replay-btn" data-action="replay">
          ${Art.UI_ICONS.rotateCcw(2)}
          <span>${Art.esc(t.replay)}</span>
        </button>

        <div class="story-caption-wrap" id="story-caption-wrap"></div>

        ${nextBtnHtml}
      </div>
    </main>`;

    renderedView = 'story';
    renderedMonthId = monthId;
    renderedDay = day;
    renderedLang = state.lang;
  }

  function updateStoryPlaybackUI() {
    const day = state.selectedDay;
    const monthId = state.selectedMonthId;
    if (day === null) return;

    const t = Data.I18N[state.lang];
    const plan = Data.getDayPlan(day, monthId);
    const lastStep = plan.steps.length - 1;
    const { step, done, silent, run } = state.playback;
    const currentStep = plan.steps[step] || plan.steps[0];
    const captionText = currentStep.text[state.lang];

    // Play scene Web Audio sound effect when (month, day, step, run) changes
    const sfxKey = `${monthId}-${day}-${step}-${run}`;
    if (sfxKey !== lastSfxKey) {
      lastSfxKey = sfxKey;
      AudioMgr.playSfx(currentStep.scene);

      // Re-mount stage element to cleanly trigger entry animations
      const stageWrap = document.getElementById('story-stage-wrap');
      if (stageWrap) {
        stageWrap.innerHTML = `<div class="story-stage a-fade-in">
          ${Art.renderStoryScene(currentStep, captionText)}
        </div>`;
      }
    }

    // Update moment dots
    const dotBtns = rootEl.querySelectorAll('.moment-dot');
    dotBtns.forEach((btn, idx) => {
      btn.classList.toggle('moment-dot--active', idx === step);
      btn.classList.toggle('moment-dot--done', idx < step);
      if (idx === step) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });

    // Update Replay button gentle bob when story finishes
    const replayBtn = document.getElementById('replay-btn');
    if (replayBtn) {
      replayBtn.classList.toggle('a-bob', done);
    }

    // Update caption & night sleeping place badge
    const captionWrap = document.getElementById('story-caption-wrap');
    if (captionWrap) {
      const sleepName = Data.getPlaceName(state.lang, plan.sleep);
      const hintBtn = silent
        ? `<button type="button" class="sound-hint-btn" data-action="replay" title="${Art.esc(t.soundHint)}" aria-label="${Art.esc(t.soundHint)}">
             ${Art.UI_ICONS.volume2(2)}
           </button>`
        : '';
      const sleepBadge =
        step === lastStep ? Art.renderSleepBadge(plan.sleep, 'story-sleep-badge a-fade-in') : '';

      captionWrap.innerHTML = `
        <p class="story-caption" aria-live="polite">${Art.esc(captionText)}</p>
        ${hintBtn}
        ${sleepBadge}
        <span class="sr-only">${Art.esc(t.sleepAt)}: ${Art.esc(sleepName)}</span>
      `;
    }
  }

  function render() {
    if (state.selectedDay === null) {
      renderCalendarView();
    } else {
      if (
        renderedView !== 'story' ||
        renderedMonthId !== state.selectedMonthId ||
        renderedDay !== state.selectedDay ||
        renderedLang !== state.lang
      ) {
        renderStoryShell();
      }
      updateStoryPlaybackUI();
    }
  }

  /* ------------------------------------------------------------------------
     Event Delegation (Touch-First Pointer Handling + Mouse/Keyboard)
     ------------------------------------------------------------------------ */

  const TOUCH_DRIFT_PX = 40;
  const activeTouches = new Map();
  let suppressClickUntil = 0;

  function triggerAction(btn) {
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'open-day') {
      const monthInfo = Data.getMonth(state.selectedMonthId);
      const day = Number(btn.dataset.day);
      if (day >= 1 && day <= monthInfo.daysInMonth) openDay(day);
    } else if (action === 'prev-month') {
      const prev = Data.getAdjacentMonthId(state.selectedMonthId, -1);
      if (prev) selectMonth(prev);
    } else if (action === 'next-month') {
      const next = Data.getAdjacentMonthId(state.selectedMonthId, 1);
      if (next) selectMonth(next);
    } else if (action === 'back') {
      goBack();
    } else if (action === 'replay') {
      replayDay();
    } else if (action === 'next') {
      nextDay();
    } else if (action === 'lang') {
      const code = btn.dataset.lang;
      if (code === 'en' || code === 'ja') setLang(code);
    } else if (action === 'jump-step') {
      const idx = Number(btn.dataset.step);
      AudioMgr.unlockAudio();
      player.jumpToStep(idx);
    }
  }

  // Passive touchstart enables immediate :active feedback on iOS Safari
  document.addEventListener('touchstart', () => {}, { passive: true });

  rootEl.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    const btn = event.target.closest('[data-action]');
    if (!btn) return;

    // Warm up Web Audio immediately on finger down
    AudioMgr.unlockAudio();
    btn.classList.add('is-pressed');
    activeTouches.set(event.pointerId, {
      btn,
      startX: event.clientX,
      startY: event.clientY,
    });
  });

  window.addEventListener('pointermove', (event) => {
    const info = activeTouches.get(event.pointerId);
    if (!info) return;
    const dist = Math.hypot(event.clientX - info.startX, event.clientY - info.startY);
    info.btn.classList.toggle('is-pressed', dist <= TOUCH_DRIFT_PX);
  });

  function clearTouch(pointerId) {
    const info = activeTouches.get(pointerId);
    if (!info) return null;
    info.btn.classList.remove('is-pressed');
    activeTouches.delete(pointerId);
    return info;
  }

  window.addEventListener('pointerup', (event) => {
    const info = clearTouch(event.pointerId);
    if (!info) return;
    const dist = Math.hypot(event.clientX - info.startX, event.clientY - info.startY);
    if (dist <= TOUCH_DRIFT_PX && info.btn.isConnected) {
      suppressClickUntil = performance.now() + 450;
      triggerAction(info.btn);
    }
  });

  window.addEventListener('pointercancel', (event) => {
    clearTouch(event.pointerId);
  });

  rootEl.addEventListener('click', (event) => {
    if (performance.now() < suppressClickUntil) return;
    const btn = event.target.closest('[data-action]');
    triggerAction(btn);
  });

  window.addEventListener('popstate', (event) => {
    const next = event.state;
    if (next && next.view === 'day' && typeof next.day === 'number') {
      openDay(next.day, { monthId: next.monthId || state.selectedMonthId, fromHistory: true });
    } else {
      hasHistoryEntry = false;
      if (next && next.monthId && Data.MONTHS.some((m) => m.id === next.monthId)) {
        state.selectedMonthId = next.monthId;
      }
      if (state.selectedDay !== null) {
        closeDayView();
      } else {
        render();
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (state.selectedDay === null) {
      if (event.key === 'ArrowRight' && !event.altKey) {
        const next = Data.getAdjacentMonthId(state.selectedMonthId, 1);
        if (next) selectMonth(next);
      } else if (event.key === 'ArrowLeft' && !event.altKey) {
        const prev = Data.getAdjacentMonthId(state.selectedMonthId, -1);
        if (prev) selectMonth(prev);
      }
      return;
    }
    if (event.key === 'Escape' || event.key === 'BrowserBack') {
      event.preventDefault();
      goBack();
    } else if (event.key === 'ArrowRight' && !event.altKey) {
      nextDay();
    } else if (event.key === 'ArrowLeft' && !event.altKey) {
      prevDay();
    } else if (event.key === 'r' || event.key === 'R') {
      replayDay();
    }
  });

  function refreshDate() {
    const prevKey = state.today.toDateString();
    const now = new Date();
    if (now.toDateString() !== prevKey) {
      state.today = now;
      if (state.selectedDay === null) render();
    }
  }

  window.setInterval(refreshDate, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDate();
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (Data.MONTHS.some((m) => m.id === hash)) {
      state.selectedMonthId = hash;
      if (state.selectedDay !== null) closeDayView();
      else render();
    }
  });

  // Register offline service worker (on http/https origins)
  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' || window.location.protocol === 'http:')
  ) {
    let reloadingForSw = false;
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloadingForSw) {
        reloadingForSw = true;
        window.location.reload();
      }
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    });
  }

  // Initial render
  render();
})();
