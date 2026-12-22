/* ==========================================================================
   Web Audio Sound Effects & Cue-Synced Voiceover Player
   ========================================================================== */

window.CalendarAudio = (function () {
  const { AUDIO_CUES } = window.CalendarData;
  const FALLBACK_STEP_SECONDS = 4.5;

  let ctx = null;

  function unlockAudio() {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function tone(freq, delay, duration, opts = {}) {
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = opts.wave || 'sine';
    osc.frequency.setValueAtTime(freq, start);
    if (opts.to) {
      osc.frequency.exponentialRampToValueAtTime(opts.to, start + duration);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(opts.gain ?? 0.07, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  function noise(delay, duration, fromFreq, toFreq, peakGain = 0.06) {
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const sampleCount = Math.ceil(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(fromFreq, start);
    filter.frequency.exponentialRampToValueAtTime(toFreq, start + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peakGain, start + duration * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(start);
  }

  function arpeggio(notes, spacing = 0.14, wave = 'triangle') {
    notes.forEach((freq, i) => tone(freq, i * spacing, 0.5, { wave }));
  }

  const SFX = {
    tap: () => tone(660, 0, 0.14, { to: 990, gain: 0.09 }),
    wake: () => arpeggio([523, 659, 784]),
    sleep: () => arpeggio([659, 523, 392], 0.32, 'sine'),
    school: () => {
      tone(784, 0, 0.7, { gain: 0.06 });
      tone(622, 0.45, 0.9, { gain: 0.06 });
    },
    planeGo: () => noise(0, 1.8, 300, 2400),
    planeHome: () => noise(0, 1.8, 2400, 300),
    visitGrandparents: () => arpeggio([523, 784, 1047]),
    dinner: () => {
      tone(2093, 0, 0.25, { gain: 0.04 });
      tone(2349, 0.3, 0.25, { gain: 0.04 });
    },
    breakfast: () => {
      tone(2093, 0, 0.25, { gain: 0.04 });
      tone(1760, 0.3, 0.25, { gain: 0.04 });
    },
    cookies: () => {
      tone(1568, 0.3, 1.2, { gain: 0.07 });
      tone(2093, 0.3, 1.2, { gain: 0.03 });
    },
    christmas: () => arpeggio([1047, 1319, 1568, 2093, 1568, 2093], 0.12),
    lights: () => arpeggio([1319, 1568, 2093, 2637], 0.16, 'sine'),
    party: () => {
      noise(0, 0.12, 1800, 600, 0.09);
      arpeggio([523, 659, 784, 1047], 0.1);
    },
    train: () => {
      for (const t of [0, 0.4]) {
        tone(740, t, 0.3, { gain: 0.05 });
        tone(932, t, 0.3, { gain: 0.05 });
      }
      for (const t of [0.9, 1.15, 1.4, 1.65]) {
        noise(t, 0.16, 900, 500, 0.05);
      }
    },
    games: () => {
      for (const t of [0, 0.09, 0.18]) {
        noise(t, 0.06, 2500, 1500, 0.06);
      }
      tone(880, 0.32, 0.2, { gain: 0.06 });
    },
    play: () => tone(300, 0, 0.3, { to: 640, gain: 0.07 }),
    oshogatsu: () => {
      noise(0, 0.1, 1800, 700, 0.08);
      arpeggio([523, 587, 659, 784, 1047], 0.11, 'triangle');
    },
    jpSchool: () => {
      tone(659, 0, 0.45, { gain: 0.06 });
      tone(523, 0.35, 0.45, { gain: 0.06 });
      tone(587, 0.7, 0.45, { gain: 0.06 });
      tone(392, 1.05, 0.75, { gain: 0.06 });
    },
    englishClass: () => arpeggio([523, 659, 784, 1047], 0.12, 'triangle'),
    phoneCall: () => {
      for (const base of [0, 0.45]) {
        tone(880, base, 0.16, { gain: 0.055 });
        tone(1109, base + 0.12, 0.18, { gain: 0.055 });
      }
    },
  };

  function playSfx(name) {
    if (!ctx || !SFX[name]) return;
    try {
      SFX[name]();
    } catch (_) {
      // Ignore audio errors
    }
  }

  function createStoryPlayer(onStateChange) {
    let audioEl = null;
    let runId = 0;
    let rafId = 0;
    let timers = [];
    let currentCues = [FALLBACK_STEP_SECONDS, FALLBACK_STEP_SECONDS * 2];
    let currentTexts = null;
    let currentLang = 'en';
    let stepCount = 3;
    let usingSpeech = false;
    let state = { step: 0, done: false, silent: false, run: 0 };

    function setState(patch) {
      const next = typeof patch === 'function' ? patch(state) : { ...state, ...patch };
      const changed =
        next.step !== state.step ||
        next.done !== state.done ||
        next.silent !== state.silent ||
        next.run !== state.run;
      state = next;
      if (changed) onStateChange(state);
    }

    function cancelSpeech() {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {
          // Ignore speech cancellation errors
        }
      }
    }

    function stop() {
      runId += 1;
      usingSpeech = false;
      cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
      cancelSpeech();
      if (audioEl) {
        audioEl.onended = null;
        audioEl.onerror = null;
        audioEl.pause();
      }
    }

    function start(audioKey, lang, stepTexts = null) {
      stop();
      const myRun = runId;
      const trackKey = audioKey ? `${lang}/${audioKey}` : '';
      const cueInfo = trackKey ? AUDIO_CUES[trackKey] : null;
      stepCount = Array.isArray(stepTexts) && stepTexts.length > 0 ? stepTexts.length : 3;
      const lastStep = stepCount - 1;
      currentCues = cueInfo
        ? cueInfo.cues
        : Array.from({ length: lastStep }, (_, i) => FALLBACK_STEP_SECONDS * (i + 1));
      currentTexts = stepTexts;
      currentLang = lang;

      setState({ step: 0, done: false, silent: false, run: myRun });

      let fellBack = false;

      function startSilentTimer(fromStep = 0) {
        timers.forEach((id) => window.clearTimeout(id));
        timers = [];
        usingSpeech = false;
        setState((prev) => ({ ...prev, step: fromStep, silent: true }));
        let delayIdx = 1;
        for (let s = fromStep + 1; s <= lastStep; s++) {
          const stepNum = s;
          timers.push(
            window.setTimeout(() => {
              if (myRun === runId) setState((prev) => ({ ...prev, step: stepNum }));
            }, FALLBACK_STEP_SECONDS * 1000 * delayIdx)
          );
          delayIdx += 1;
        }
        timers.push(
          window.setTimeout(() => {
            if (myRun === runId) setState((prev) => ({ ...prev, done: true }));
          }, FALLBACK_STEP_SECONDS * 1000 * delayIdx)
        );
      }

      function speakStep(stepIdx) {
        if (myRun !== runId || !currentTexts || !currentTexts[stepIdx]) return;
        cancelSpeech();
        usingSpeech = true;
        setState((prev) => ({ ...prev, step: stepIdx, silent: false }));

        try {
          const utter = new SpeechSynthesisUtterance(currentTexts[stepIdx]);
          utter.lang = currentLang === 'ja' ? 'ja-JP' : 'en-US';
          utter.rate = 0.92;
          utter.pitch = 1.05;

          let finished = false;
          const safetyTimer = window.setTimeout(() => {
            if (!finished && myRun === runId) {
              finished = true;
              startSilentTimer(stepIdx);
            }
          }, 10000);
          timers.push(safetyTimer);

          utter.onend = () => {
            if (finished || myRun !== runId) return;
            finished = true;
            window.clearTimeout(safetyTimer);
            if (stepIdx < lastStep) {
              timers.push(
                window.setTimeout(() => {
                  if (myRun === runId) speakStep(stepIdx + 1);
                }, 450)
              );
            } else {
              setState((prev) => ({ ...prev, step: lastStep, done: true }));
            }
          };

          utter.onerror = () => {
            if (finished || myRun !== runId) return;
            finished = true;
            window.clearTimeout(safetyTimer);
            startSilentTimer(stepIdx);
          };

          window.speechSynthesis.speak(utter);
        } catch (_) {
          startSilentTimer(stepIdx);
        }
      }

      function fallbackToTimer() {
        if (fellBack || myRun !== runId) return;
        fellBack = true;
        cancelAnimationFrame(rafId);
        if (
          currentTexts &&
          typeof window !== 'undefined' &&
          'speechSynthesis' in window &&
          typeof SpeechSynthesisUtterance !== 'undefined'
        ) {
          speakStep(0);
        } else {
          startSilentTimer(0);
        }
      }

      // Skip MP3 fetch when no pre-recorded clip exists so speech starts synchronously on tap
      if (!cueInfo) {
        fallbackToTimer();
        return;
      }

      if (!audioEl) {
        audioEl = new Audio();
        audioEl.preload = 'auto';
        audioEl.setAttribute('playsinline', '');
      }

      function tick() {
        if (myRun !== runId) return;
        const t = audioEl.currentTime;
        let nextStep = 0;
        for (let i = 0; i < currentCues.length; i++) {
          if (t >= currentCues[i]) nextStep = i + 1;
        }
        nextStep = Math.min(nextStep, lastStep);
        if (state.step !== nextStep) {
          setState((prev) => ({ ...prev, step: nextStep }));
        }
        rafId = requestAnimationFrame(tick);
      }

      audioEl.onended = () => {
        if (myRun !== runId) return;
        cancelAnimationFrame(rafId);
        setState((prev) => ({ ...prev, step: lastStep, done: true }));
      };
      audioEl.onerror = fallbackToTimer;

      const nextSrc = `audio/${trackKey}.mp3`;
      const sameTrack = audioEl.getAttribute('src') === nextSrc;
      if (sameTrack) {
        try {
          if (audioEl.readyState > 0) audioEl.currentTime = 0;
        } catch (_) {
          // iOS Safari can reject currentTime before metadata loads
        }
      } else {
        audioEl.src = nextSrc;
      }

      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (myRun === runId) {
              rafId = requestAnimationFrame(tick);
            }
          })
          .catch(fallbackToTimer);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    function jumpToStep(stepIndex) {
      const lastStep = stepCount - 1;
      const clamped = Math.max(0, Math.min(lastStep, stepIndex));
      if (usingSpeech) {
        timers.forEach((id) => window.clearTimeout(id));
        timers = [];
        cancelSpeech();
        if (currentTexts && currentTexts[clamped] && 'speechSynthesis' in window) {
          try {
            const utter = new SpeechSynthesisUtterance(currentTexts[clamped]);
            utter.lang = currentLang === 'ja' ? 'ja-JP' : 'en-US';
            utter.rate = 0.92;
            utter.pitch = 1.05;
            window.speechSynthesis.speak(utter);
          } catch (_) {
            // Ignore speech error
          }
        }
      } else if (audioEl && !state.silent && audioEl.readyState > 0) {
        const targetTime =
          clamped === 0 ? 0 : (currentCues[clamped - 1] ?? FALLBACK_STEP_SECONDS * clamped) + 0.05;
        try {
          audioEl.currentTime = Math.min(
            targetTime,
            Number.isFinite(audioEl.duration) ? Math.max(0, audioEl.duration - 0.1) : targetTime
          );
          if (audioEl.paused) {
            audioEl.play().catch(() => {});
          }
        } catch (_) {
          // Ignore seek errors on unloaded media
        }
      } else if (state.silent) {
        timers.forEach((id) => window.clearTimeout(id));
        timers = [];
      }
      setState((prev) => ({ ...prev, step: clamped, done: clamped === lastStep && prev.done }));
    }

    return {
      start,
      stop,
      jumpToStep,
      getState: () => state,
    };
  }

  return {
    unlockAudio,
    playSfx,
    createStoryPlayer,
  };
})();
