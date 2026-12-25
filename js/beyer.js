/**
 * BEYER ETÜT PRATİK MOTORU & GRAND STAFF (ÇİFT PORTE) ÇİZİCİSİ
 * Web MIDI API + Süre (Duration) + Uzatma Bağı (Tie) + İfade Bağı (Slur/Legato) Doğrulaması
 */

class BeyerPracticeEngine {
  constructor() {
    this.etudes = window.BEYER_ETUDES || [];
    this.currentEtude = this.etudes[0] || null;
    this.handFilter = 'both'; // 'both' | 'rh' | 'lh'
    this.activeSteps = [];
    this.currentStepIdx = 0;
    this.mistakes = 0;
    this.totalAttempts = 0;
    this.isCompleted = false;
    this.isPaused = false;
    this.showNoteNames = true;
    this.showFingerings = true;
    this.showActiveCursor = true;
    this.showTargetKeyHint = true;
    this.playMidiAudioInBrowser = false;
    this.checkDurationAndTies = true;
    this.followRepeats = true;
    this.metronomeEnabled = false;
    this.bpm = 76;

    // Chord & Duration / Tie / Legato state
    this.matchedInCurrentStep = new Set();
    this.checkedRhInStep = false;
    this.checkedLhInStep = false;
    this.pressedMidiNotes = new Set();
    this.lastNoteOffMap = new Map(); // midi -> timestamp when released
    this.prevRhState = null; // { midis, continueSlur, tieToNext }
    this.prevLhState = null; // { midis, continueSlur, tieToNext }
    this.prevPrevRhMidis = [];
    this.prevPrevLhMidis = [];
    this.sustainedNotes = new Map(); // midi -> { endBeat, minEndMs, beats, hand, label }
    this.chordFirstNoteTime = null;

    this.holdActive = false;
    this.holdStartTime = 0;
    this.holdTargetMs = 0;
    this.holdTargetBeats = 1;
    this.holdAdvanceCount = 1; // >1 if tied across steps
    this.holdTimer = null;

    this.errorStepIdx = null;
    this.mistakeReasons = new Map(); // stepIdx -> Set<string>
    this.errorTimeout = null;
    this.artToastTimeout = null;

    // Demo playback & metronome timers
    this.demoPlaying = false;
    this.demoTimers = [];
    this.metronomeTimer = null;
    this.metronomeBeat = 0;

    // Persistence
    this.bestScores = this.loadBestScores();
    this.initialized = false;
  }

  init() {
    if (this.initialized) {
      this.renderStaff();
      this.renderMiniPiano();
      return;
    }
    this.initialized = true;

    this.bindDomControls();
    this.bindMidiEvents();
    this.renderEtudeList();
    if (this.currentEtude) {
      this.selectEtude(this.currentEtude.id);
    }
  }

  loadBestScores() {
    try {
      const raw = localStorage.getItem('piyano_beyer_scores');
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  saveBestScore(etudeId, accuracy) {
    const prev = this.bestScores[etudeId] || 0;
    if (accuracy > prev) {
      this.bestScores[etudeId] = accuracy;
      try {
        localStorage.setItem('piyano_beyer_scores', JSON.stringify(this.bestScores));
      } catch (e) {}
    }
  }

  bindDomControls() {
    const connectBtn = document.getElementById('beyer-midi-connect-btn');
    if (connectBtn) {
      connectBtn.addEventListener('click', () => window.midiEngine?.connect());
    }

    const deviceSelect = document.getElementById('beyer-midi-select');
    if (deviceSelect) {
      deviceSelect.addEventListener('change', (e) => {
        window.midiEngine?.selectInput(e.target.value);
      });
    }

    const restartBtn = document.getElementById('beyer-restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => this.resetPractice());
    }

    const demoBtn = document.getElementById('beyer-demo-btn');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => this.toggleDemoPlayback());
    }

    const pauseBtn = document.getElementById('beyer-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => this.togglePause());
    }

    const metroBtn = document.getElementById('beyer-metro-btn');
    if (metroBtn) {
      metroBtn.addEventListener('click', () => this.toggleMetronome());
    }

    const bpmSlider = document.getElementById('beyer-bpm-slider');
    const bpmVal = document.getElementById('beyer-bpm-val');
    if (bpmSlider) {
      bpmSlider.addEventListener('input', (e) => {
        this.bpm = parseInt(e.target.value, 10);
        if (bpmVal) bpmVal.textContent = `${this.bpm} BPM`;
        if (this.metronomeEnabled) {
          this.stopMetronome();
          this.startMetronome();
        }
      });
    }

    const handChips = document.querySelectorAll('.hand-chip');
    handChips.forEach(chip => {
      chip.addEventListener('click', () => {
        handChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.handFilter = chip.dataset.hand;
        this.resetPractice();
      });
    });

    const toggleCursor = document.getElementById('beyer-toggle-cursor');
    if (toggleCursor) {
      toggleCursor.addEventListener('change', (e) => {
        this.showActiveCursor = e.target.checked;
        this.renderStaff();
      });
    }

    const toggleRepeats = document.getElementById('beyer-toggle-repeats');
    if (toggleRepeats) {
      toggleRepeats.addEventListener('change', (e) => {
        this.followRepeats = e.target.checked;
        this.resetPractice();
      });
    }

    const toggleDuration = document.getElementById('beyer-toggle-duration');
    if (toggleDuration) {
      toggleDuration.addEventListener('change', (e) => {
        this.checkDurationAndTies = e.target.checked;
        const holdWrap = document.getElementById('beyer-hold-wrap');
        if (holdWrap) holdWrap.style.display = this.checkDurationAndTies ? 'flex' : 'none';
        this.cancelActiveHold();
      });
    }

    const toggleNames = document.getElementById('beyer-toggle-names');
    if (toggleNames) {
      toggleNames.addEventListener('change', (e) => {
        this.showNoteNames = e.target.checked;
        this.renderStaff();
      });
    }

    const toggleFingerings = document.getElementById('beyer-toggle-fingerings');
    if (toggleFingerings) {
      toggleFingerings.addEventListener('change', (e) => {
        this.showFingerings = e.target.checked;
        this.renderStaff();
      });
    }

    const toggleHint = document.getElementById('beyer-toggle-key-hint');
    if (toggleHint) {
      toggleHint.addEventListener('change', (e) => {
        this.showTargetKeyHint = e.target.checked;
        this.updateMiniPianoHighlights();
      });
    }

    const toggleMidiSound = document.getElementById('beyer-toggle-midi-sound');
    if (toggleMidiSound) {
      toggleMidiSound.addEventListener('change', (e) => {
        this.playMidiAudioInBrowser = e.target.checked;
      });
    }

    const nextEtudeBtn = document.getElementById('beyer-next-etude-btn');
    if (nextEtudeBtn) {
      nextEtudeBtn.addEventListener('click', () => this.goToNextEtude());
    }

    const staffViewport = document.getElementById('beyer-staff-viewport');
    const mistakeTooltip = document.getElementById('beyer-mistake-tooltip');
    if (staffViewport) {
      staffViewport.addEventListener('click', (e) => {
        const hit = e.target.closest('[data-step-idx]');
        if (!hit) return;
        const idx = parseInt(hit.dataset.stepIdx, 10);
        if (!Number.isNaN(idx)) {
          this.jumpToStep(idx);
        }
      });

      if (mistakeTooltip) {
        staffViewport.addEventListener('mousemove', (e) => {
          const dot = e.target.closest('.beyer-mistake-dot');
          if (!dot) {
            mistakeTooltip.classList.add('hidden');
            return;
          }
          mistakeTooltip.textContent = dot.dataset.reason || 'Hata';
          mistakeTooltip.style.left = `${e.clientX + 12}px`;
          mistakeTooltip.style.top = `${e.clientY - 36}px`;
          mistakeTooltip.classList.remove('hidden');
        });
        staffViewport.addEventListener('mouseleave', () => {
          mistakeTooltip.classList.add('hidden');
        });
      }
    }

    const prevTopBtn = document.getElementById('beyer-prev-etude-btn');
    if (prevTopBtn) {
      prevTopBtn.addEventListener('click', () => this.goToPrevEtude());
    }

    const nextTopBtn = document.getElementById('beyer-next-top-btn');
    if (nextTopBtn) {
      nextTopBtn.addEventListener('click', () => this.goToNextEtude());
    }

    const toggleDrawerBtn = document.getElementById('beyer-toggle-drawer-btn');
    const closeDrawerBtn = document.getElementById('beyer-close-drawer-btn');
    if (toggleDrawerBtn) {
      toggleDrawerBtn.addEventListener('click', () => this.toggleDrawer());
    }
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', () => this.setDrawerOpen(false));
    }
  }

  toggleDrawer() {
    const drawer = document.getElementById('beyer-drawer');
    if (!drawer) return;
    this.setDrawerOpen(drawer.classList.contains('collapsed'));
  }

  setDrawerOpen(isOpen) {
    const drawer = document.getElementById('beyer-drawer');
    const btn = document.getElementById('beyer-toggle-drawer-btn');
    if (drawer) {
      drawer.classList.toggle('collapsed', !isOpen);
      drawer.style.display = isOpen ? 'flex' : 'none';
    }
    if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  bindMidiEvents() {
    if (!window.midiEngine) return;

    window.midiEngine.onStatusChange((info) => this.updateMidiStatusUI(info));

    window.midiEngine.onNoteOn((noteInfo) => {
      this.pressedMidiNotes.add(noteInfo.midi);
      this.updateMiniPianoHighlights();

      if (window.appState && window.appState.activeTab !== 'beyer') return;

      if (this.playMidiAudioInBrowser && window.pianoAudio) {
        window.pianoAudio.playNote(noteInfo.freq, 1.1, noteInfo.velocity || 0.75);
      }

      this.handleIncomingNoteOn(noteInfo.midi, noteInfo);
    });

    window.midiEngine.onNoteOff((noteInfo) => {
      this.pressedMidiNotes.delete(noteInfo.midi);
      this.lastNoteOffMap.set(noteInfo.midi, performance.now());
      this.updateMiniPianoHighlights();

      if (window.appState && window.appState.activeTab !== 'beyer') return;
      this.handleIncomingNoteOff(noteInfo.midi);
    });

    this.updateMidiStatusUI({
      status: window.midiEngine.status,
      inputs: window.midiEngine.inputs,
      activeInput: window.midiEngine.getActiveInput()
    });

    if (window.midiEngine.isSupported) {
      window.midiEngine.connect();
    }
  }

  updateMidiStatusUI({ status, inputs, activeInput }) {
    const pill = document.getElementById('beyer-midi-pill');
    const text = document.getElementById('beyer-midi-status-text');
    const select = document.getElementById('beyer-midi-select');
    const connectBtn = document.getElementById('beyer-midi-connect-btn');

    if (!pill || !text) return;

    pill.className = 'midi-pill';
    if (status === 'connected' && activeInput) {
      pill.classList.add('connected');
      text.textContent = `Bağlı: ${activeInput.name}`;
      if (connectBtn) connectBtn.classList.add('hidden');
    } else if (status === 'unsupported') {
      pill.classList.add('unsupported');
      text.textContent = 'Web MIDI desteklenmiyor (Chrome/Edge kullanın)';
      if (connectBtn) connectBtn.classList.add('hidden');
    } else if (status === 'denied') {
      pill.classList.add('denied');
      text.textContent = 'MIDI izni reddedildi';
      if (connectBtn) connectBtn.classList.remove('hidden');
    } else {
      text.textContent = 'MIDI Piyano Bağlı Değil';
      if (connectBtn) connectBtn.classList.remove('hidden');
    }

    if (select) {
      if (inputs && inputs.length > 0) {
        select.classList.remove('hidden');
        select.innerHTML = inputs.map(i =>
          `<option value="${i.id}" ${activeInput && activeInput.id === i.id ? 'selected' : ''}>${i.name}</option>`
        ).join('');
      } else {
        select.classList.add('hidden');
      }
    }
  }

  renderEtudeList() {
    const listEl = document.getElementById('beyer-etude-list');
    if (!listEl) return;

    listEl.innerHTML = this.etudes.map(etude => {
      const best = this.bestScores[etude.id];
      const isActive = this.currentEtude && this.currentEtude.id === etude.id;
      const handLabel = etude.hands === 'rh' ? 'Sağ El' : etude.hands === 'lh' ? 'Sol El' : 'İki El';
      return `
        <button class="beyer-etude-item ${isActive ? 'active' : ''}" data-etude-id="${etude.id}">
          <div class="etude-item-top">
            <span class="etude-num-badge">${etude.number}</span>
            ${best ? `<span class="etude-best-score">✓ %${best}</span>` : `<span class="etude-item-meta">${etude.difficulty}</span>`}
          </div>
          <div class="etude-item-title">${etude.title.replace(/^(No\.\s*\d+\s*Tema|Var\.\s*\d+|Etüt[^—]*)\s*—\s*/, '')}</div>
          <div class="etude-item-meta">${handLabel} • ${etude.timeSignature[0]}/${etude.timeSignature[1]} • ${etude.tempo} BPM</div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.beyer-etude-item').forEach(btn => {
      btn.addEventListener('click', () => this.selectEtude(btn.dataset.etudeId));
    });
  }

  selectEtude(etudeId) {
    const found = this.etudes.find(e => e.id === etudeId);
    if (!found) return;

    this.stopDemoPlayback();
    this.currentEtude = found;
    this.bpm = found.tempo;

    const bpmSlider = document.getElementById('beyer-bpm-slider');
    const bpmVal = document.getElementById('beyer-bpm-val');
    if (bpmSlider) bpmSlider.value = this.bpm;
    if (bpmVal) bpmVal.textContent = `${this.bpm} BPM`;

    this.handFilter = found.hands === 'both' ? 'both' : found.hands;
    document.querySelectorAll('.hand-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.hand === this.handFilter);
    });

    const titleEl = document.getElementById('beyer-current-title');
    const descEl = document.getElementById('beyer-current-desc');
    const tipEl = document.getElementById('beyer-current-tip');
    if (titleEl) titleEl.textContent = found.title;
    if (descEl) descEl.textContent = `${found.subtitle} — ${found.description}`;
    if (tipEl) tipEl.textContent = `💡 İpucu: ${found.focusTip}`;

    const posCard = document.getElementById('beyer-hand-pos-card');
    const posRh = document.getElementById('beyer-pos-rh');
    const posLh = document.getElementById('beyer-pos-lh');
    if (posCard && posRh && posLh) {
      if (found.handPosition) {
        posRh.textContent = `Sağ El: ${found.handPosition.rh}`;
        posLh.textContent = `Sol El: ${found.handPosition.lh}`;
        posCard.classList.remove('hidden');
      } else {
        posCard.classList.add('hidden');
      }
    }

    this.renderEtudeList();
    this.setDrawerOpen(false);
    this.resetPractice();
  }

  durationToBeats(dur) {
    const map = { w: 4, 'h.': 3, h: 2, q: 1, e: 0.5 };
    return map[dur] || 1;
  }

  buildActiveSteps() {
    if (!this.currentEtude) return [];
    const rawSteps = this.currentEtude.steps;
    const sequence = [];
    const repeatedMeasures = new Set();
    let repeatStartRawIdx = 0;
    let inRepeatPass = false;

    for (let i = 0; i < rawSteps.length; i++) {
      const s = rawSteps[i];
      if (s.repeatStart) {
        repeatStartRawIdx = i;
      }
      sequence.push({ rawIdx: i, pass: inRepeatPass ? 2 : 1 });

      // Check if this is the last step of a measure that has repeatEnd
      const nextStep = rawSteps[i + 1];
      const isEndOfMeasure = !nextStep || nextStep.measure !== s.measure;
      if (this.followRepeats && isEndOfMeasure) {
        const measureHasRepeatEnd = rawSteps.some(st => st.measure === s.measure && st.repeatEnd);
        if (measureHasRepeatEnd) {
          if (!repeatedMeasures.has(s.measure)) {
            repeatedMeasures.add(s.measure);
            inRepeatPass = true;
            i = repeatStartRawIdx - 1;
          } else {
            inRepeatPass = false;
          }
        }
      }
    }

    let inRhSlur = false;
    let inLhSlur = false;
    let perfBeatCursor = 0;
    let prevRawBeat = null;
    let prevStepDurationBeats = 1;

    return sequence.map(({ rawIdx, pass }) => {
      const step = rawSteps[rawIdx];
      const rhStartsHere = Boolean(step.slurStart || step.rhSlurStart);
      const lhStartsHere = Boolean(step.slurStart || step.lhSlurStart);
      const rhEndsHere = Boolean(step.slurEnd || step.rhSlurEnd);
      const lhEndsHere = Boolean(step.slurEnd || step.lhSlurEnd);

      const entersRhSlur = inRhSlur;
      const entersLhSlur = inLhSlur;

      if (rhEndsHere) inRhSlur = false;
      if (lhEndsHere) inLhSlur = false;
      if (rhStartsHere) inRhSlur = true;
      if (lhStartsHere) inLhSlur = true;

      const rhNotes = [];
      const lhNotes = [];
      const rhPlayNotes = [];
      const lhPlayNotes = [];
      if ((this.handFilter === 'both' || this.handFilter === 'rh') && step.rh) {
        const rhArr = Array.isArray(step.rh) ? step.rh : [step.rh];
        rhArr.forEach(n => {
          rhNotes.push(n);
          if (!step.rhTiedFromPrev) rhPlayNotes.push(n);
        });
      }
      if ((this.handFilter === 'both' || this.handFilter === 'lh') && step.lh) {
        const lhArr = Array.isArray(step.lh) ? step.lh : [step.lh];
        lhArr.forEach(n => {
          lhNotes.push(n);
          if (!step.lhTiedFromPrev) lhPlayNotes.push(n);
        });
      }

      const expected = [...rhPlayNotes, ...lhPlayNotes];
      const beatsPerMeasure = this.currentEtude.timeSignature[0];
      const rawBeat = (step.measure - 1) * beatsPerMeasure + (step.beat - 1);
      if (prevRawBeat !== null) {
        if (rawBeat > prevRawBeat) {
          perfBeatCursor += (rawBeat - prevRawBeat);
        } else {
          // Repeat jump back: advance perfBeatCursor by the previous step's beats
          perfBeatCursor += prevStepDurationBeats;
        }
      }
      prevRawBeat = rawBeat;

      const rhBeats = rhNotes.length > 0 ? this.durationToBeats(step.rhDuration || 'q') : 0;
      const lhBeats = lhNotes.length > 0 ? this.durationToBeats(step.lhDuration || 'q') : 0;
      const rhPlayBeats = rhPlayNotes.length > 0 ? (rhBeats + (step.rhTieToNext || step.tieToNext ? 1 : 0)) : 0;
      const lhPlayBeats = lhPlayNotes.length > 0 ? (lhBeats + (step.lhTieToNext ? 1 : 0)) : 0;
      const stepBeats = (rhPlayBeats > 0 && lhPlayBeats > 0) ? Math.min(rhPlayBeats, lhPlayBeats) : (rhPlayBeats || lhPlayBeats || 1);
      prevStepDurationBeats = stepBeats;
      return {
        ...step,
        originalIdx: rawIdx,
        pass,
        totalBeat: perfBeatCursor,
        rhBeats: rhPlayBeats,
        lhBeats: lhPlayBeats,
        inRhSlur: rhPlayNotes.length > 0 && entersRhSlur,
        rhContinuesSlur: rhPlayNotes.length > 0 && inRhSlur,
        inLhSlur: lhNotes.length > 0 && entersLhSlur,
        lhContinuesSlur: lhNotes.length > 0 && inLhSlur,
        rhMidis: rhPlayNotes.map(n => MidiInputEngine.noteNameToMidi(n)),
        lhMidis: lhPlayNotes.map(n => MidiInputEngine.noteNameToMidi(n)),
        beats: stepBeats,
        expectedNotes: expected,
        expectedMidis: expected.map(n => MidiInputEngine.noteNameToMidi(n))
      };
    }).filter(s => s.expectedMidis.length > 0);
  }

  resetPractice() {
    this.stopDemoPlayback();
    this.cancelActiveHold();
    this.activeSteps = this.buildActiveSteps();
    this.currentStepIdx = 0;
    this.mistakes = 0;
    this.totalAttempts = 0;
    this.isCompleted = false;
    this.setPaused(false);
    this.matchedInCurrentStep.clear();
    this.checkedRhInStep = false;
    this.checkedLhInStep = false;
    this.prevRhState = null;
    this.prevLhState = null;
    this.prevPrevRhMidis = [];
    this.prevPrevLhMidis = [];
    this.sustainedNotes.clear();
    this.chordFirstNoteTime = null;
    this.errorStepIdx = null;
    this.mistakeReasons.clear();

    const banner = document.getElementById('beyer-complete-banner');
    if (banner) banner.classList.add('hidden');

    this.updateHoldBar(0, '—');
    this.updateFeedbackStats('Hazır — ilk notayı çal', null);
    this.renderStaff();
    this.renderMiniPiano();
  }

  togglePause() {
    this.setPaused(!this.isPaused);
  }

  setPaused(paused) {
    this.isPaused = paused;
    const btn = document.getElementById('beyer-pause-btn');
    if (btn) {
      btn.textContent = paused ? '▶ Devam Et' : '⏸ Duraklat';
      btn.classList.toggle('active-toggle', paused);
    }
    if (paused) {
      this.cancelActiveHold();
      this.matchedInCurrentStep.clear();
      this.sustainedNotes.clear();
      this.chordFirstNoteTime = null;
      this.updateHoldBar(0, 'Duraklatıldı (serbest çalım)');
      this.updateFeedbackStats('⏸ Duraklatıldı (serbest çalım)', null);
    } else if (!this.isCompleted && this.initialized) {
      this.updateHoldBar(0, '—');
      this.updateFeedbackStats('▶ Devam ediyor', null);
    }
  }

  jumpToStep(stepIdx) {
    if (stepIdx < 0 || stepIdx >= this.activeSteps.length) return;
    this.stopDemoPlayback();
    this.cancelActiveHold();
    this.currentStepIdx = stepIdx;
    this.isCompleted = false;
    this.matchedInCurrentStep.clear();
    this.checkedRhInStep = false;
    this.checkedLhInStep = false;
    this.prevRhState = null;
    this.prevLhState = null;
    this.prevPrevRhMidis = [];
    this.prevPrevLhMidis = [];
    this.sustainedNotes.clear();
    this.chordFirstNoteTime = null;
    this.errorStepIdx = null;

    const banner = document.getElementById('beyer-complete-banner');
    if (banner) banner.classList.add('hidden');

    this.updateHoldBar(0, '—');
    this.updateFeedbackStats(`Seçilen noktadan devam (${stepIdx + 1}. adım)`, null);
    this.renderStaff();
    this.updateMiniPianoHighlights();
  }

  formatNoteLabel(noteName) {
    const midi = MidiInputEngine.noteNameToMidi(noteName);
    const info = MidiInputEngine.midiToNoteInfo(midi);
    const isAnglo = window.appState?.notationSystem === 'anglo';
    return isAnglo ? info.en : `${info.pitchNameTr}${info.octave}`;
  }

  updateHoldBar(percent, labelText) {
    const fill = document.getElementById('beyer-hold-fill');
    const label = document.getElementById('beyer-hold-label');
    if (fill) fill.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    if (label && labelText !== undefined) label.textContent = `⏱ Basılı Tutma Süresi: ${labelText}`;
  }

  updateFeedbackStats(lastActionText, lastActionType) {
    const progressEl = document.getElementById('beyer-stat-progress');
    const targetEl = document.getElementById('beyer-stat-target');
    const playedEl = document.getElementById('beyer-stat-played');
    const accuracyEl = document.getElementById('beyer-stat-accuracy');

    const total = this.activeSteps.length;
    if (progressEl) {
      const currStep = this.activeSteps[this.currentStepIdx];
      const passBadge = (!this.isCompleted && currStep?.pass === 2) ? ' (🔁 Röpriz)' : '';
      progressEl.textContent = `${Math.min(this.currentStepIdx, total)} / ${total}${passBadge}`;
    }

    if (targetEl) {
      if (this.isCompleted) {
        targetEl.textContent = 'Tamamlandı!';
        targetEl.className = 'feedback-stat-value ok';
      } else if (this.activeSteps[this.currentStepIdx]) {
        const step = this.activeSteps[this.currentStepIdx];
        const names = step.expectedNotes.map(n => this.formatNoteLabel(n));
        targetEl.textContent = `${names.join(' + ')} (${step.beats}v)`;
        targetEl.className = 'feedback-stat-value';
      } else {
        targetEl.textContent = '-';
      }
    }

    if (playedEl && lastActionText !== undefined) {
      playedEl.textContent = lastActionText;
      playedEl.className = 'feedback-stat-value';
      if (lastActionType === 'ok') playedEl.classList.add('ok');
      if (lastActionType === 'err') playedEl.classList.add('err');
    }

    if (accuracyEl) {
      const acc = this.totalAttempts === 0
        ? 100
        : Math.max(0, Math.round(((this.totalAttempts - this.mistakes) / this.totalAttempts) * 100));
      accuracyEl.textContent = `%${acc}`;
    }
  }

  handleIncomingNoteOn(midiNumber, noteInfo, isVirtual = false) {
    if (this.isCompleted || this.demoPlaying || this.isPaused) return;
    const step = this.activeSteps[this.currentStepIdx];
    if (!step) return;

    // Ignore re-triggers while already holding this step's notes
    if (this.holdActive && step.expectedMidis.includes(midiNumber)) return;

    this.totalAttempts += 1;
    const info = noteInfo || MidiInputEngine.midiToNoteInfo(midiNumber);
    const playedLabel = window.appState?.notationSystem === 'anglo' ? info.en : `${info.pitchNameTr}${info.octave}`;

    if (step.expectedMidis.includes(midiNumber)) {
      if (this.matchedInCurrentStep.size === 0 && step.expectedMidis.length > 1) {
        this.chordFirstNoteTime = performance.now();
      }
      this.matchedInCurrentStep.add(midiNumber);
      step.expectedMidis.forEach(req => {
        if (this.pressedMidiNotes.has(req)) {
          this.matchedInCurrentStep.add(req);
        }
      });

      this.flashMiniKey(midiNumber, 'correct-flash');

      // Check articulation immediately for whichever hand just pressed
      if (this.checkDurationAndTies) {
        if (!this.checkedRhInStep && step.rhMidis.includes(midiNumber)) {
          this.checkedRhInStep = true;
          this.checkHandArticulation('Sağ el', this.prevRhState, this.prevPrevRhMidis, step.rhMidis, step.inRhSlur);
        }
        if (!this.checkedLhInStep && step.lhMidis.includes(midiNumber)) {
          this.checkedLhInStep = true;
          this.checkHandArticulation('Sol el', this.prevLhState, this.prevPrevLhMidis, step.lhMidis, step.inLhSlur);
        }
      }

      const allMatched = step.expectedMidis.every(req => this.matchedInCurrentStep.has(req));
      if (!allMatched) {
        this.updateFeedbackStats(`✓ ${playedLabel} (diğer eli bas)`, 'ok');
        return;
      }

      // 1. Two-hand simultaneous strike check (sekme kontrolü)
      if (!isVirtual && step.expectedMidis.length > 1 && this.chordFirstNoteTime !== null) {
        const syncDelta = performance.now() - this.chordFirstNoteTime;
        if (syncDelta > 85) {
          this.mistakes += 1;
          this.recordMistake(this.currentStepIdx, `İki el sekmesi (${Math.round(syncDelta)} ms)`);
          this.showArticulationWarning(`👐 İki el aynı anda basmalı! (${Math.round(syncDelta)} ms sekme)`);
          this.updateFeedbackStats(`👐 İki el sekmesi (${Math.round(syncDelta)}ms)`, 'err');
        }
      }
      this.chordFirstNoteTime = null;

      // 2. Register any multi-beat sustained note in the longer hand
      if (this.checkDurationAndTies) {
        this.registerSustainedNotes(step);
      }

      // Compute combined beats across any tied continuation steps (tieToNext)
      let combinedBeats = step.beats;
      let advanceCount = 1;
      let cursor = this.currentStepIdx;
      while (this.activeSteps[cursor]?.tieToNext && this.activeSteps[cursor + 1]) {
        cursor += 1;
        advanceCount += 1;
        combinedBeats += this.activeSteps[cursor].beats;
      }

      if (!this.checkDurationAndTies || combinedBeats <= 1) {
        if (this.checkDurationAndTies) {
          this.updateHoldBar(100, `✓ ${combinedBeats} vuruş`);
        }
        this.completeCurrentStep(advanceCount, playedLabel);
        return;
      }

      // Start duration hold check for long notes (h, h., w, or tied)
      const secPerBeat = 60 / this.bpm;
      const targetMs = combinedBeats * secPerBeat * 1000 * 0.74;
      this.startHoldCheck(targetMs, combinedBeats, advanceCount, playedLabel);
    } else {
      this.mistakes += 1;
      this.recordMistake(this.currentStepIdx, `Yanlış nota (basılan: ${playedLabel})`);
      this.errorStepIdx = this.currentStepIdx;
      this.flashMiniKey(midiNumber, 'wrong-flash');
      this.updateFeedbackStats(`✗ ${playedLabel} (yanlış)`, 'err');
      this.renderStaff();

      if (this.errorTimeout) clearTimeout(this.errorTimeout);
      this.errorTimeout = setTimeout(() => {
        this.errorStepIdx = null;
        this.renderStaff();
      }, 450);
    }
  }

  handleIncomingNoteOff(midiNumber) {
    if (this.isPaused) return;
    const currStep = this.activeSteps[this.currentStepIdx];

    // Check multi-beat sustained notes (e.g. LH whole note while RH plays quarters)
    if (this.checkDurationAndTies && this.sustainedNotes.has(midiNumber)) {
      const sus = this.sustainedNotes.get(midiNumber);
      const currBeat = currStep ? currStep.totalBeat : sus.endBeat;
      const elapsedOk = performance.now() >= sus.minEndMs;
      const beatOk = currBeat >= (sus.endBeat - 0.5) && elapsedOk;
      if (!beatOk) {
        this.sustainedNotes.delete(midiNumber);
        this.mistakes += 1;
        this.recordMistake(this.currentStepIdx, `${sus.hand} (${sus.label}): Erken bırakıldı (${sus.beats} vuruş)`);
        this.showArticulationWarning(`⏱ ${sus.hand} (${sus.label}): Erken bıraktın! ${sus.beats} vuruş basılı tutmalısın.`);
        this.updateFeedbackStats(`⏱ ${sus.hand} erken bıraktı (${sus.beats}v)`, 'err');
      } else {
        this.sustainedNotes.delete(midiNumber);
      }
    }

    if (!this.holdActive || !currStep) return;

    if (currStep.expectedMidis.includes(midiNumber)) {
      const elapsed = performance.now() - this.holdStartTime;
      if (elapsed < this.holdTargetMs) {
        this.cancelActiveHold();
        this.mistakes += 1;
        this.recordMistake(this.currentStepIdx, `Erken bırakıldı (${this.holdTargetBeats} vuruş tut)`);
        this.matchedInCurrentStep.clear();
        this.errorStepIdx = this.currentStepIdx;
        this.updateHoldBar(0, `Erken bıraktın! (${this.holdTargetBeats} vuruş tut)`);
        this.showArticulationWarning(`⏱ Erken bıraktın! Bu notayı ${this.holdTargetBeats} vuruş tutmalısın.`);
        this.updateFeedbackStats(`⏱ Erken bıraktın (${this.holdTargetBeats}v)`, 'err');
        this.renderStaff();
        setTimeout(() => {
          this.errorStepIdx = null;
          this.renderStaff();
        }, 450);
      }
    }
  }

  registerSustainedNotes(step) {
    const secPerBeat = 60 / this.bpm;
    const now = performance.now();
    // Clear any previous sustained notes whose endBeat has been reached
    for (const [m, sus] of this.sustainedNotes.entries()) {
      if (step.totalBeat >= sus.endBeat) {
        this.sustainedNotes.delete(m);
      }
    }
    if (step.rhMidis.length > 0 && step.rhBeats > step.beats) {
      step.rhMidis.forEach(m => {
        const info = MidiInputEngine.midiToNoteInfo(m);
        this.sustainedNotes.set(m, {
          endBeat: step.totalBeat + step.rhBeats,
          minEndMs: now + step.rhBeats * secPerBeat * 1000 * 0.72,
          beats: step.rhBeats,
          hand: 'Sağ el',
          label: `${info.pitchNameTr}${info.octave}`
        });
      });
    }
    if (step.lhMidis.length > 0 && step.lhBeats > step.beats) {
      step.lhMidis.forEach(m => {
        const info = MidiInputEngine.midiToNoteInfo(m);
        this.sustainedNotes.set(m, {
          endBeat: step.totalBeat + step.lhBeats,
          minEndMs: now + step.lhBeats * secPerBeat * 1000 * 0.72,
          beats: step.lhBeats,
          hand: 'Sol el',
          label: `${info.pitchNameTr}${info.octave}`
        });
      });
    }
  }

  startHoldCheck(targetMs, beats, advanceCount, playedLabel) {
    this.cancelActiveHold();
    this.holdActive = true;
    this.holdStartTime = performance.now();
    this.holdTargetMs = targetMs;
    this.holdTargetBeats = beats;
    this.holdAdvanceCount = advanceCount;

    const labelStr = `${beats} vuruş (${playedLabel}) — tut...`;
    this.updateFeedbackStats(`⏳ ${playedLabel} (${beats}v tut)`, null);

    this.holdTimer = setInterval(() => {
      if (!this.holdActive) return;
      const elapsed = performance.now() - this.holdStartTime;
      const pct = Math.min(100, (elapsed / this.holdTargetMs) * 100);
      this.updateHoldBar(pct, labelStr);

      if (elapsed >= this.holdTargetMs) {
        const adv = this.holdAdvanceCount;
        this.cancelActiveHold();
        this.updateHoldBar(100, `✓ ${beats} vuruş tamam`);
        this.completeCurrentStep(adv, playedLabel);
      }
    }, 35);
  }

  cancelActiveHold() {
    this.holdActive = false;
    if (this.holdTimer) {
      clearInterval(this.holdTimer);
      this.holdTimer = null;
    }
  }

  recordMistake(stepIdx, reason) {
    if (!this.mistakeReasons.has(stepIdx)) {
      this.mistakeReasons.set(stepIdx, new Set());
    }
    this.mistakeReasons.get(stepIdx).add(reason);
    if (this.initialized) {
      this.renderStaff();
    }
  }

  showArticulationWarning(message) {
    const toast = document.getElementById('beyer-art-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    if (this.artToastTimeout) clearTimeout(this.artToastTimeout);
    this.artToastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2400);
  }

  checkHandArticulation(handLabel, prevState, prevPrevMidis, currMidis, currInSlur) {
    if (!prevState || currMidis.length === 0 || prevState.tieToNext) return;
    const isRepeatedPitch = currMidis.some(m => prevState.midis.includes(m));
    if (isRepeatedPitch) return;

    // Check if an even older note (2+ steps ago) from this hand is still held down (smearing)
    const olderStillHeld = (prevPrevMidis || []).some(m =>
      !currMidis.includes(m) && !prevState.midis.includes(m) && !this.sustainedNotes.has(m) && this.pressedMidiNotes.has(m)
    );
    if (olderStillHeld) {
      this.mistakes += 1;
      this.recordMistake(this.currentStepIdx, `${handLabel}: Eski tuş bırakılmadı`);
      this.showArticulationWarning(`☝️ ${handLabel}: Eski tuşu kaldır! Birden fazla notayı basılı tutma.`);
      this.updateFeedbackStats(`☝️ ${handLabel} tuş biriktirme`, 'err');
    }

    const now = performance.now();
    const anyStillHeld = prevState.midis.some(m => this.pressedMidiNotes.has(m));
    const isLegatoTransition = prevState.continueSlur && currInSlur;

    if (isLegatoTransition) {
      const latestOff = Math.max(...prevState.midis.map(m => this.lastNoteOffMap.get(m) || 0));
      const gapMs = anyStillHeld ? 0 : (now - latestOff);
      if (gapMs > 140) {
        this.mistakes += 1;
        this.recordMistake(this.currentStepIdx, `${handLabel}: Bağlı (Legato) çalınmadı`);
        this.showArticulationWarning(`〰️ ${handLabel}: Bağlı (Legato) çal! Önceki tuşu bırakmadan bas.`);
        this.updateFeedbackStats(`〰️ ${handLabel} legato hatası`, 'err');
      }
    } else {
      // Non-legato / phrase break: previous key must be lifted before pressing new phrase note
      if (anyStillHeld) {
        this.mistakes += 1;
        this.recordMistake(this.currentStepIdx, `${handLabel}: Bağsız geçişte tuş bırakılmadı`);
        this.showArticulationWarning(`✂️ ${handLabel}: Bağsız geçiş! Yeni cümlede önceki tuşu bırak.`);
        this.updateFeedbackStats(`✂️ ${handLabel} bağsız geçiş!`, 'err');
      }
    }
  }

  completeCurrentStep(advanceCount, playedLabel) {
    const lastCompleted = this.activeSteps[this.currentStepIdx + advanceCount - 1] || this.activeSteps[this.currentStepIdx];
    if (lastCompleted) {
      if (lastCompleted.rhMidis.length > 0) {
        this.prevPrevRhMidis = this.prevRhState ? [...this.prevRhState.midis] : [];
        this.prevRhState = {
          midis: [...lastCompleted.rhMidis],
          continueSlur: lastCompleted.rhContinuesSlur,
          tieToNext: Boolean(lastCompleted.tieToNext)
        };
      }
      if (lastCompleted.lhMidis.length > 0) {
        this.prevPrevLhMidis = this.prevLhState ? [...this.prevLhState.midis] : [];
        this.prevLhState = {
          midis: [...lastCompleted.lhMidis],
          continueSlur: lastCompleted.lhContinuesSlur,
          tieToNext: Boolean(lastCompleted.tieToNext)
        };
      }
    }

    this.currentStepIdx += advanceCount;
    this.matchedInCurrentStep.clear();
    this.checkedRhInStep = false;
    this.checkedLhInStep = false;
    this.errorStepIdx = null;

    // Clear sustained notes whose endBeat has been reached by the next step
    const nextStep = this.activeSteps[this.currentStepIdx];
    if (nextStep) {
      for (const [m, sus] of this.sustainedNotes.entries()) {
        if (nextStep.totalBeat >= sus.endBeat) {
          this.sustainedNotes.delete(m);
        }
      }
    } else {
      this.sustainedNotes.clear();
    }

    if (this.currentStepIdx >= this.activeSteps.length) {
      this.completeEtude();
    } else {
      this.updateFeedbackStats(`✓ ${playedLabel}`, 'ok');
      this.renderStaff();
      this.updateMiniPianoHighlights();
    }
  }

  completeEtude() {
    this.isCompleted = true;
    this.cancelActiveHold();
    const accuracy = this.totalAttempts === 0
      ? 100
      : Math.max(0, Math.round(((this.totalAttempts - this.mistakes) / this.totalAttempts) * 100));

    this.saveBestScore(this.currentEtude.id, accuracy);
    if (window.pianoAudio && window.pianoAudio.playSuccessSfx) {
      window.pianoAudio.playSuccessSfx();
    }

    this.updateFeedbackStats('Harika! Etüt bitti', 'ok');
    this.renderStaff();
    this.updateMiniPianoHighlights();
    this.renderEtudeList();

    const banner = document.getElementById('beyer-complete-banner');
    const summary = document.getElementById('beyer-complete-summary');
    if (banner && summary) {
      summary.textContent = `Doğruluk: %${accuracy} • Hata: ${this.mistakes}`;
      banner.classList.remove('hidden');
    }
  }

  goToPrevEtude() {
    const idx = this.etudes.findIndex(e => e.id === this.currentEtude?.id);
    if (idx > 0) {
      this.selectEtude(this.etudes[idx - 1].id);
    } else if (this.etudes.length > 0) {
      this.selectEtude(this.etudes[this.etudes.length - 1].id);
    }
  }

  goToNextEtude() {
    const idx = this.etudes.findIndex(e => e.id === this.currentEtude?.id);
    if (idx >= 0 && idx + 1 < this.etudes.length) {
      this.selectEtude(this.etudes[idx + 1].id);
    } else if (this.etudes.length > 0) {
      this.selectEtude(this.etudes[0].id);
    }
  }

  /* ========================================================================
     DEMO PLAYBACK & METRONOME
     ======================================================================== */
  toggleDemoPlayback() {
    if (this.demoPlaying) {
      this.stopDemoPlayback();
    } else {
      this.startDemoPlayback();
    }
  }

  startDemoPlayback() {
    if (!this.currentEtude || !window.pianoAudio) return;
    window.pianoAudio.ensureContext();
    this.resetPractice();
    this.demoPlaying = true;

    const demoBtn = document.getElementById('beyer-demo-btn');
    if (demoBtn) demoBtn.textContent = '⏹ Durdur';

    const secPerBeat = 60 / this.bpm;
    const beatsPerMeasure = this.currentEtude.timeSignature[0];
    let maxEndMs = 0;

    this.activeSteps.forEach((step, idx) => {
      const delayMs = step.totalBeat * secPerBeat * 1000;
      const sustainSec = Math.max(0.35, step.beats * secPerBeat * 0.92);
      if (delayMs + sustainSec * 1000 > maxEndMs) {
        maxEndMs = delayMs + sustainSec * 1000;
      }

      const timer = setTimeout(() => {
        if (!this.demoPlaying) return;
        this.currentStepIdx = idx;
        this.renderStaff();
        this.updateMiniPianoHighlights();
        step.expectedMidis.forEach(midi => {
          const info = MidiInputEngine.midiToNoteInfo(midi);
          window.pianoAudio.playNote(info.freq, sustainSec, 0.72);
          this.flashMiniKey(midi, 'correct-flash');
        });
      }, delayMs);

      this.demoTimers.push(timer);
    });

    const endTimer = setTimeout(() => {
      this.stopDemoPlayback();
      this.currentStepIdx = 0;
      this.renderStaff();
      this.updateMiniPianoHighlights();
    }, maxEndMs + 250);
    this.demoTimers.push(endTimer);
  }

  stopDemoPlayback() {
    this.demoPlaying = false;
    this.demoTimers.forEach(t => clearTimeout(t));
    this.demoTimers = [];
    const demoBtn = document.getElementById('beyer-demo-btn');
    if (demoBtn) demoBtn.textContent = '▶ Dinle (Demo)';
  }

  toggleMetronome() {
    if (this.metronomeEnabled) {
      this.stopMetronome();
    } else {
      this.startMetronome();
    }
  }

  startMetronome() {
    this.metronomeEnabled = true;
    this.metronomeBeat = 0;
    const metroBtn = document.getElementById('beyer-metro-btn');
    if (metroBtn) metroBtn.classList.add('active-toggle');

    const intervalMs = (60 / this.bpm) * 1000;
    const tick = () => {
      if (!this.metronomeEnabled) return;
      const beatsPerMeasure = this.currentEtude?.timeSignature?.[0] || 4;
      const isDownbeat = (this.metronomeBeat % beatsPerMeasure) === 0;
      this.playMetronomeClick(isDownbeat);
      this.metronomeBeat += 1;
    };
    tick();
    this.metronomeTimer = setInterval(tick, intervalMs);
  }

  stopMetronome() {
    this.metronomeEnabled = false;
    if (this.metronomeTimer) {
      clearInterval(this.metronomeTimer);
      this.metronomeTimer = null;
    }
    const metroBtn = document.getElementById('beyer-metro-btn');
    if (metroBtn) metroBtn.classList.remove('active-toggle');
  }

  playMetronomeClick(isDownbeat) {
    if (!window.pianoAudio) return;
    window.pianoAudio.ensureContext();
    const ctx = window.pianoAudio.ctx;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isDownbeat ? 1100 : 780, ctx.currentTime);
    gain.gain.setValueAtTime(isDownbeat ? 0.16 : 0.09, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.06);
  }

  /* ========================================================================
     GRAND STAFF (SOL + FA ANAHTARI) + BAĞ (SLUR & TIE) SVG ÇİZİMİ
     ======================================================================== */
  diatonicStep(noteName) {
    const match = /^([A-G])(?:#|b)?(-?\d+)$/.exec(noteName);
    if (!match) return 28;
    const letters = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
    return parseInt(match[2], 10) * 7 + letters[match[1]];
  }

  getNoteY(noteName, clef, staffTopY, lineGap) {
    const step = this.diatonicStep(noteName);
    const refStep = clef === 'treble' ? 30 : 18;
    const bottomLineY = staffTopY + 4 * lineGap;
    return bottomLineY - (step - refStep) * (lineGap / 2);
  }

  renderStaff() {
    const container = document.getElementById('beyer-staff-viewport');
    if (!container || !this.currentEtude) return;

    const steps = this.currentEtude.steps;
    const lhClef = this.currentEtude.lhClef || 'bass';
    const maxMeasure = Math.max(...steps.map(s => s.measure));
    const measuresPerRow = this.currentEtude.measuresPerRow || maxMeasure;
    const numRows = Math.ceil(maxMeasure / measuresPerRow);
    const beatsPerMeasure = this.currentEtude.timeSignature[0];

    const leftClefWidth = 92;
    const rowPaddingRight = 18;
    const minMeasurePx = measuresPerRow <= 6 ? 145 : measuresPerRow <= 8 ? 112 : 96;
    const svgWidth = Math.max(960, leftClefWidth + measuresPerRow * minMeasurePx + rowPaddingRight);
    const measureWidth = (svgWidth - leftClefWidth - rowPaddingRight) / measuresPerRow;
    const lineGap = 9;
    const rowHeight = 176;
    const svgHeight = numRows * rowHeight + 28;

    const currActiveStep = this.activeSteps[this.currentStepIdx];
    const currOrigIdx = currActiveStep ? currActiveStep.originalIdx : -1;

    const stepCoords = steps.map((step) => {
      const row = Math.floor((step.measure - 1) / measuresPerRow);
      const startMeasure = row * measuresPerRow + 1;
      const mOffset = step.measure - startMeasure;
      const mX = leftClefWidth + mOffset * measureWidth;
      const noteX = mX + 22 + ((step.beat - 1) / beatsPerMeasure) * (measureWidth - 28);
      const trebleTop = 30 + row * rowHeight;
      const bassTop = trebleTop + 72;
      const rhNote = Array.isArray(step.rh) ? step.rh[0] : step.rh;
      const lhNote = Array.isArray(step.lh) ? step.lh[0] : step.lh;
      const rhY = rhNote ? this.getNoteY(rhNote, 'treble', trebleTop, lineGap) : trebleTop + 18;
      const lhY = lhNote ? this.getNoteY(lhNote, lhClef, bassTop, lineGap) : bassTop + 18;
      return { row, x: noteX, rhY, lhY, trebleTop, bassTop };
    });

    let svg = `<svg viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beyer Etüt Portesi">`;
    let mistakeDotsSvg = '';

    for (let row = 0; row < numRows; row++) {
      const startMeasure = row * measuresPerRow + 1;
      const endMeasure = Math.min(maxMeasure, startMeasure + measuresPerRow - 1);
      const rowMeasuresCount = endMeasure - startMeasure + 1;
      const rowEndX = leftClefWidth + rowMeasuresCount * measureWidth;

      const trebleTop = 30 + row * rowHeight;
      const bassTop = trebleTop + 72;

      if (row === 0) {
        svg += `<text x="12" y="${trebleTop + 62}" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="700" fill="var(--text-primary)" text-anchor="middle">${this.currentEtude.number}</text>`;
      }

      svg += `<line x1="34" y1="${trebleTop}" x2="34" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="2.3"/>`;
      svg += `<path d="M31,${trebleTop} C22,${trebleTop + 28} 22,${trebleTop + 46} 30,${trebleTop + 54} C22,${trebleTop + 62} 22,${trebleTop + 84} 31,${bassTop + 4 * lineGap}" fill="none" stroke="var(--staff-line-color)" stroke-width="2"/>`;

      for (let i = 0; i < 5; i++) {
        const ty = trebleTop + i * lineGap;
        const by = bassTop + i * lineGap;
        svg += `<line x1="34" y1="${ty}" x2="${rowEndX}" y2="${ty}" stroke="var(--staff-line-color)" stroke-width="1.1" opacity="0.82"/>`;
        svg += `<line x1="34" y1="${by}" x2="${rowEndX}" y2="${by}" stroke="var(--staff-line-color)" stroke-width="1.1" opacity="0.82"/>`;
      }

      svg += `<text x="41" y="${trebleTop + 34}" font-family="'Noto Music', serif" font-size="37" fill="var(--staff-line-color)">𝄞</text>`;
      if (lhClef === 'treble') {
        svg += `<text x="41" y="${bassTop + 34}" font-family="'Noto Music', serif" font-size="37" fill="var(--staff-line-color)">𝄞</text>`;
      } else {
        svg += `<text x="41" y="${bassTop + 28}" font-family="'Noto Music', serif" font-size="32" fill="var(--staff-line-color)">𝄢</text>`;
      }

      if (row === 0) {
        const [num, den] = this.currentEtude.timeSignature;
        if (num === 4 && den === 4) {
          svg += `<text x="73" y="${trebleTop + 25}" font-family="Georgia, 'Times New Roman', serif" font-size="23" font-weight="700" fill="var(--staff-line-color)" text-anchor="middle">C</text>`;
          svg += `<text x="73" y="${bassTop + 25}" font-family="Georgia, 'Times New Roman', serif" font-size="23" font-weight="700" fill="var(--staff-line-color)" text-anchor="middle">C</text>`;
        } else {
          svg += `<text x="73" y="${trebleTop + 17}" font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="700" fill="var(--staff-line-color)" text-anchor="middle">${num}</text>`;
          svg += `<text x="73" y="${trebleTop + 34}" font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="700" fill="var(--staff-line-color)" text-anchor="middle">${den}</text>`;
          svg += `<text x="73" y="${bassTop + 17}" font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="700" fill="var(--staff-line-color)" text-anchor="middle">${num}</text>`;
          svg += `<text x="73" y="${bassTop + 34}" font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="700" fill="var(--staff-line-color)" text-anchor="middle">${den}</text>`;
        }
      }

      for (let m = startMeasure; m <= endMeasure; m++) {
        const mOffset = m - startMeasure;
        const mX = leftClefWidth + mOffset * measureWidth;
        const mEndX = mX + measureWidth;

        const hasRepeatStart = steps.some(s => s.measure === m && s.repeatStart);
        if (hasRepeatStart) {
          const prevHadRepeatEnd = m > startMeasure && steps.some(s => s.measure === m - 1 && s.repeatEnd);
          if (prevHadRepeatEnd) {
            // Combined :||: barline — just add right-side dots after mX
            svg += `<circle cx="${mX + 6}" cy="${trebleTop + 1.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
            svg += `<circle cx="${mX + 6}" cy="${trebleTop + 2.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
            svg += `<circle cx="${mX + 6}" cy="${bassTop + 1.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
            svg += `<circle cx="${mX + 6}" cy="${bassTop + 2.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
          } else {
            svg += `<line x1="${mX - 12}" y1="${trebleTop}" x2="${mX - 12}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="2.6"/>`;
            svg += `<line x1="${mX - 7}" y1="${trebleTop}" x2="${mX - 7}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="1.2"/>`;
            svg += `<circle cx="${mX - 2}" cy="${trebleTop + 1.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
            svg += `<circle cx="${mX - 2}" cy="${trebleTop + 2.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
            svg += `<circle cx="${mX - 2}" cy="${bassTop + 1.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
            svg += `<circle cx="${mX - 2}" cy="${bassTop + 2.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
          }
        }

        const hasRepeatEnd = steps.some(s => s.measure === m && s.repeatEnd);
        if (hasRepeatEnd) {
          svg += `<line x1="${mEndX - 5}" y1="${trebleTop}" x2="${mEndX - 5}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="1.2"/>`;
          svg += `<line x1="${mEndX}" y1="${trebleTop}" x2="${mEndX}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="2.8"/>`;
          svg += `<circle cx="${mEndX - 10}" cy="${trebleTop + 1.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
          svg += `<circle cx="${mEndX - 10}" cy="${trebleTop + 2.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
          svg += `<circle cx="${mEndX - 10}" cy="${bassTop + 1.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
          svg += `<circle cx="${mEndX - 10}" cy="${bassTop + 2.5 * lineGap}" r="2" fill="var(--staff-line-color)"/>`;
        } else if (m === maxMeasure) {
          svg += `<line x1="${mEndX - 5}" y1="${trebleTop}" x2="${mEndX - 5}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="1.2"/>`;
          svg += `<line x1="${mEndX}" y1="${trebleTop}" x2="${mEndX}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="3"/>`;
        } else {
          svg += `<line x1="${mEndX}" y1="${trebleTop}" x2="${mEndX}" y2="${bassTop + 4 * lineGap}" stroke="var(--staff-line-color)" stroke-width="1.15"/>`;
        }
      }

      steps.forEach((step, origIdx) => {
        if (step.measure < startMeasure || step.measure > endMeasure) return;
        const { x: noteX } = stepCoords[origIdx];
        // Map origIdx to current-pass activeIdx (or first activeIdx) for click & mistake highlighting
        const matchingActiveIndices = [];
        this.activeSteps.forEach((as, ai) => {
          if (as.originalIdx === origIdx) matchingActiveIndices.push(ai);
        });
        const aIdx = matchingActiveIndices.find(ai => ai >= this.currentStepIdx) ?? matchingActiveIndices[matchingActiveIndices.length - 1];

        let stateClass = 'state-pending';
        if (aIdx !== undefined) {
          if (this.isCompleted || (this.showActiveCursor && origIdx < currOrigIdx)) {
            stateClass = 'state-done';
          } else if (this.errorStepIdx === aIdx) {
            stateClass = 'state-error';
          } else if (this.showActiveCursor && origIdx === currOrigIdx) {
            stateClass = 'state-active';
          }
        }

        const hasMistakeHere = matchingActiveIndices.some(ai => this.mistakeReasons.has(ai));
        const mistakeText = matchingActiveIndices
          .flatMap(ai => this.mistakeReasons.has(ai) ? Array.from(this.mistakeReasons.get(ai)) : [])
          .join(' • ')
          .replace(/"/g, '&quot;');

        if (this.showActiveCursor && stateClass === 'state-active') {
          svg += `<rect x="${noteX - 13}" y="${trebleTop - 10}" width="26" height="${(bassTop + 4 * lineGap) - trebleTop + 20}" rx="8" fill="var(--accent-gold)" opacity="0.14"/>`;
        }

        if (hasMistakeHere) {
          svg += `<rect x="${noteX - 11}" y="${trebleTop - 8}" width="22" height="${(bassTop + 4 * lineGap) - trebleTop + 16}" rx="6" fill="var(--accent-rose)" opacity="0.10"/>`;
        }

        if (aIdx !== undefined) {
          svg += `<rect x="${noteX - 14}" y="${trebleTop - 18}" width="28" height="${(bassTop + 4 * lineGap) - trebleTop + 36}" fill="transparent" data-step-idx="${aIdx}" style="cursor:pointer;" />`;
        }

        if (hasMistakeHere) {
          mistakeDotsSvg += `<g class="beyer-mistake-dot" data-reason="${mistakeText}"><title>${mistakeText}</title><circle cx="${noteX}" cy="${trebleTop - 16}" r="9" fill="transparent"/><circle cx="${noteX}" cy="${trebleTop - 16}" r="4.5" fill="var(--accent-rose)"/></g>`;
        }

        if (step.countBeats) {
          const countStr = beatsPerMeasure === 3 ? '1  2  3' : '1  2  3  4';
          svg += `<text x="${noteX + 16}" y="${trebleTop + 4 * lineGap + 21}" font-family="Georgia, serif" font-style="italic" font-size="10.5" fill="var(--text-muted)" text-anchor="middle">${countStr}</text>`;
        }

        if (step.rest) {
          if (step.rest === 'w') {
            svg += `<rect x="${noteX - 6}" y="${trebleTop + lineGap}" width="12" height="4.5" fill="var(--staff-line-color)"/>`;
            svg += `<rect x="${noteX - 6}" y="${bassTop + lineGap}" width="12" height="4.5" fill="var(--staff-line-color)"/>`;
          } else if (step.rest === 'h') {
            svg += `<rect x="${noteX - 6}" y="${trebleTop + 2 * lineGap - 4.5}" width="12" height="4.5" fill="var(--staff-line-color)"/>`;
            svg += `<rect x="${noteX - 6}" y="${bassTop + 2 * lineGap - 4.5}" width="12" height="4.5" fill="var(--staff-line-color)"/>`;
          } else {
            svg += `<text x="${noteX}" y="${trebleTop + 24}" font-family="'Noto Music', serif" font-size="22" fill="var(--staff-line-color)" text-anchor="middle">𝄽</text>`;
            svg += `<text x="${noteX}" y="${bassTop + 24}" font-family="'Noto Music', serif" font-size="22" fill="var(--staff-line-color)" text-anchor="middle">𝄽</text>`;
          }
          return;
        }

        if (step.rhRest && (this.handFilter === 'both' || this.handFilter === 'rh')) {
          svg += `<text x="${noteX}" y="${trebleTop + 24}" font-family="'Noto Music', serif" font-size="22" fill="var(--staff-line-color)" text-anchor="middle">𝄽</text>`;
        }
        if (step.lhRest === 'w' && (this.handFilter === 'both' || this.handFilter === 'lh')) {
          svg += `<rect x="${noteX + 24}" y="${bassTop + lineGap}" width="12" height="4.5" fill="var(--staff-line-color)"/>`;
        }

        const isBeamedRh = (step.rhDuration === 'e') && ((steps[origIdx - 1]?.measure === step.measure && steps[origIdx - 1]?.rhDuration === 'e') || (steps[origIdx + 1]?.measure === step.measure && steps[origIdx + 1]?.rhDuration === 'e'));
        const isBeamedLh = (step.lhDuration === 'e') && ((steps[origIdx - 1]?.measure === step.measure && steps[origIdx - 1]?.lhDuration === 'e') || (steps[origIdx + 1]?.measure === step.measure && steps[origIdx + 1]?.lhDuration === 'e'));

        svg += `<g class="beyer-note-group ${stateClass}">`;
        if (step.rh && (this.handFilter === 'both' || this.handFilter === 'rh')) {
          const rhList = Array.isArray(step.rh) ? step.rh : [step.rh];
          rhList.forEach(n => {
            svg += this.renderSingleNoteSvg(n, 'treble', noteX, trebleTop, lineGap, step.rhDuration || 'q', true, step.rf, isBeamedRh);
          });
        }
        if (step.lh && (this.handFilter === 'both' || this.handFilter === 'lh')) {
          const lhList = Array.isArray(step.lh) ? step.lh : [step.lh];
          lhList.forEach(n => {
            svg += this.renderSingleNoteSvg(n, lhClef, noteX, bassTop, lineGap, step.lhDuration || 'q', false, step.lf, isBeamedLh);
          });
        }
        svg += `</g>`;

        // Draw Eighth-Note Beams in groups of up to 4 within a measure
        if (step.rhDuration === 'e' && (this.handFilter === 'both' || this.handFilter === 'rh')) {
          const prevSame = steps[origIdx - 1]?.measure === step.measure && steps[origIdx - 1]?.rhDuration === 'e';
          const isGroupStart = !prevSame || (Math.round((step.beat - 1) * 2) % 4 === 0);
          if (isGroupStart) {
            let endIdx = origIdx;
            while (endIdx + 1 < steps.length && steps[endIdx + 1].measure === step.measure && steps[endIdx + 1].rhDuration === 'e' && (endIdx - origIdx) < 3) {
              endIdx += 1;
            }
            if (endIdx > origIdx) {
              const c1 = stepCoords[origIdx];
              const c2 = stepCoords[endIdx];
              const y1 = c1.rhY >= trebleTop + 2 * lineGap ? c1.rhY - 26 : c1.rhY + 26;
              const y2 = c2.rhY >= trebleTop + 2 * lineGap ? c2.rhY - 26 : c2.rhY + 26;
              const xOff1 = c1.rhY >= trebleTop + 2 * lineGap ? 5 : -5;
              const xOff2 = c2.rhY >= trebleTop + 2 * lineGap ? 5 : -5;
              svg += `<line x1="${c1.x + xOff1}" y1="${y1}" x2="${c2.x + xOff2}" y2="${y2}" stroke="var(--staff-line-color)" stroke-width="3.2" stroke-linecap="butt"/>`;
            }
          }
        }
        if (step.lhDuration === 'e' && (this.handFilter === 'both' || this.handFilter === 'lh')) {
          const prevSame = steps[origIdx - 1]?.measure === step.measure && steps[origIdx - 1]?.lhDuration === 'e';
          const isGroupStart = !prevSame || (Math.round((step.beat - 1) * 2) % 4 === 0);
          if (isGroupStart) {
            let endIdx = origIdx;
            while (endIdx + 1 < steps.length && steps[endIdx + 1].measure === step.measure && steps[endIdx + 1].lhDuration === 'e' && (endIdx - origIdx) < 3) {
              endIdx += 1;
            }
            if (endIdx > origIdx) {
              const c1 = stepCoords[origIdx];
              const c2 = stepCoords[endIdx];
              const y1 = c1.lhY >= bassTop + 2 * lineGap ? c1.lhY - 26 : c1.lhY + 26;
              const y2 = c2.lhY >= bassTop + 2 * lineGap ? c2.lhY - 26 : c2.lhY + 26;
              const xOff1 = c1.lhY >= bassTop + 2 * lineGap ? 5 : -5;
              const xOff2 = c2.lhY >= bassTop + 2 * lineGap ? 5 : -5;
              svg += `<line x1="${c1.x + xOff1}" y1="${y1}" x2="${c2.x + xOff2}" y2="${y2}" stroke="var(--staff-line-color)" stroke-width="3.2" stroke-linecap="butt"/>`;
            }
          }
        }

        // Draw Tie Arc (Uzatma Bağı) — extend to the actual next note in that hand
        if ((step.tieToNext || step.rhTieToNext) && (this.handFilter === 'both' || this.handFilter === 'rh')) {
          const nextRhIdx = steps.findIndex((s, j) => j > origIdx && Boolean(s.rh));
          if (nextRhIdx !== -1) {
            const c1 = stepCoords[origIdx];
            const c2 = stepCoords[nextRhIdx];
            if (c1.row === c2.row) {
              const mx = (c1.x + c2.x) / 2;
              const yBase = Math.min(c1.rhY, c2.rhY) - 6;
              svg += `<path class="beyer-tie-arc" d="M${c1.x + 5},${c1.rhY - 5} Q${mx},${yBase - 14} ${c2.x - 5},${c2.rhY - 5}"/>`;
            }
          }
        }
        if (step.lhTieToNext && (this.handFilter === 'both' || this.handFilter === 'lh')) {
          const nextLhIdx = steps.findIndex((s, j) => j > origIdx && Boolean(s.lh));
          if (nextLhIdx !== -1) {
            const c1 = stepCoords[origIdx];
            const c2 = stepCoords[nextLhIdx];
            if (c1.row === c2.row) {
              const mx = (c1.x + c2.x) / 2;
              const yBase = Math.max(c1.lhY, c2.lhY) + 6;
              svg += `<path class="beyer-tie-arc" d="M${c1.x + 5},${c1.lhY + 5} Q${mx},${yBase + 14} ${c2.x - 5},${c2.lhY + 5}"/>`;
            }
          }
        }
      });
    }

    // Draw Slur Arcs (İfade / Legato Bağları)
    let rhSlurOpen = null;
    let lhSlurOpen = null;
    steps.forEach((step, idx) => {
      if ((step.slurEnd || step.rhSlurEnd) && rhSlurOpen !== null) {
        const startC = stepCoords[rhSlurOpen];
        const endC = stepCoords[idx];
        if (this.handFilter === 'both' || this.handFilter === 'rh') {
          if (startC.row === endC.row) {
            const mx = (startC.x + endC.x) / 2;
            svg += `<path class="beyer-slur-arc" d="M${startC.x},${startC.trebleTop - 8} Q${mx},${startC.trebleTop - 28} ${endC.x},${startC.trebleTop - 8}"/>`;
          } else {
            svg += `<path class="beyer-slur-arc" d="M${startC.x},${startC.trebleTop - 8} Q${(startC.x + svgWidth - 20) / 2},${startC.trebleTop - 28} ${svgWidth - 18},${startC.trebleTop - 9}"/>`;
            svg += `<path class="beyer-slur-arc" d="M96,${endC.trebleTop - 9} Q${(96 + endC.x) / 2},${endC.trebleTop - 28} ${endC.x},${endC.trebleTop - 8}"/>`;
          }
        }
        rhSlurOpen = null;
      }
      if ((step.slurEnd || step.lhSlurEnd) && lhSlurOpen !== null) {
        const startC = stepCoords[lhSlurOpen];
        const endC = stepCoords[idx];
        if (this.handFilter === 'both' || this.handFilter === 'lh') {
          const lhBottom = startC.bassTop + 4 * lineGap;
          if (startC.row === endC.row) {
            const mx = (startC.x + endC.x) / 2;
            svg += `<path class="beyer-slur-arc" d="M${startC.x},${lhBottom + 14} Q${mx},${lhBottom + 32} ${endC.x},${lhBottom + 14}"/>`;
          } else {
            const lhEndBottom = endC.bassTop + 4 * lineGap;
            svg += `<path class="beyer-slur-arc" d="M${startC.x},${lhBottom + 14} Q${(startC.x + svgWidth - 20) / 2},${lhBottom + 32} ${svgWidth - 18},${lhBottom + 14}"/>`;
            svg += `<path class="beyer-slur-arc" d="M96,${lhEndBottom + 14} Q${(96 + endC.x) / 2},${lhEndBottom + 32} ${endC.x},${lhEndBottom + 14}"/>`;
          }
        }
        lhSlurOpen = null;
      }

      if (step.slurStart || step.rhSlurStart) rhSlurOpen = idx;
      if (step.slurStart || step.lhSlurStart) lhSlurOpen = idx;
    });

    if (mistakeDotsSvg) {
      svg += `<g class="beyer-mistake-layer">${mistakeDotsSvg}</g>`;
    }

    svg += `</svg>`;
    container.innerHTML = svg;
  }

  renderSingleNoteSvg(noteName, clef, x, staffTop, lineGap, duration, isTreble, fingering, isBeamed = false) {
    const y = this.getNoteY(noteName, clef, staffTop, lineGap);
    const isHollow = duration === 'w' || duration === 'h' || duration === 'h.';
    const hasStem = duration !== 'w';
    const hasDot = duration === 'h.';
    const hasFlag = duration === 'e';

    let out = '';
    const step = this.diatonicStep(noteName);

    if (duration === 'w') {
      out += `<ellipse class="note-shape" cx="${x}" cy="${y}" rx="7.4" ry="4.5" stroke-width="0.4"/>`;
      out += `<ellipse class="note-hole" cx="${x}" cy="${y}" rx="3.7" ry="2.7" transform="rotate(28 ${x} ${y})"/>`;
    } else if (isHollow) {
      out += `<ellipse class="note-shape" cx="${x}" cy="${y}" rx="6.1" ry="4.2" stroke-width="0.4" transform="rotate(-26 ${x} ${y})"/>`;
      out += `<ellipse class="note-hole" cx="${x}" cy="${y}" rx="4.3" ry="2.1" transform="rotate(-24 ${x} ${y})"/>`;
    } else {
      out += `<ellipse class="note-shape" cx="${x}" cy="${y}" rx="5.7" ry="4.0" stroke-width="0.4" transform="rotate(-26 ${x} ${y})"/>`;
    }

    if ((clef === 'treble' && step <= 28) || (clef === 'bass' && step >= 28)) {
      if (step === 28) {
        out += `<line x1="${x - 10}" y1="${y}" x2="${x + 10}" y2="${y}" stroke="var(--staff-ledger-color)" stroke-width="1.4"/>`;
      }
    }

    if (hasDot) {
      out += `<circle class="note-shape" cx="${x + 9.5}" cy="${y - 1.5}" r="2.1"/>`;
    }

    let stemEndY = y;
    let stemUp = false;
    if (hasStem) {
      const midLineY = staffTop + 2 * lineGap;
      stemUp = y >= midLineY;
      const stemX = stemUp ? x + 5.0 : x - 5.0;
      const stemStartY = stemUp ? y - 1.2 : y + 1.2;
      stemEndY = stemUp ? y - 26 : y + 26;
      out += `<line class="note-shape" x1="${stemX}" y1="${stemStartY}" x2="${stemX}" y2="${stemEndY}" stroke-width="1.5"/>`;

      if (hasFlag && !isBeamed) {
        if (stemUp) {
          out += `<path class="note-shape" d="M${stemX},${stemEndY} Q${stemX + 8},${stemEndY + 7} ${stemX + 5},${stemEndY + 15}" fill="none" stroke-width="1.8"/>`;
        } else {
          out += `<path class="note-shape" d="M${stemX},${stemEndY} Q${stemX + 8},${stemEndY - 7} ${stemX + 5},${stemEndY - 15}" fill="none" stroke-width="1.8"/>`;
        }
      }
    }

    if (fingering && this.showFingerings) {
      let fY;
      if (isTreble) {
        fY = Math.min(staffTop - 14, y - 12);
        if (hasStem && stemUp) fY = Math.min(fY, stemEndY - 6);
      } else {
        fY = Math.max(staffTop + 4 * lineGap + 18, y + 16);
        if (hasStem && !stemUp) fY = Math.max(fY, stemEndY + 12);
      }
      out += `<text x="${x}" y="${fY}" font-family="Georgia, serif" font-size="10.5" font-weight="700" fill="var(--text-primary)" text-anchor="middle">${fingering}</text>`;
    }

    if (this.showNoteNames) {
      const label = this.formatNoteLabel(noteName).replace(/\d+$/, '');
      const labelY = isTreble ? staffTop + 4 * lineGap + 11 : staffTop + 4 * lineGap + 25;
      out += `<text x="${x}" y="${labelY}" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--text-muted)" text-anchor="middle">${label}</text>`;
    }

    return out;
  }

  /* ========================================================================
     MİNİ PRATİK PİYANO (C3 - G5)
     ======================================================================== */
  renderMiniPiano() {
    const container = document.getElementById('beyer-mini-piano');
    if (!container) return;

    const whiteNotes = [
      'C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3',
      'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4',
      'C5', 'D5', 'E5', 'F5', 'G5'
    ];
    const blackOffsets = [
      { note: 'C#3', left: 26 },
      { note: 'D#3', left: 64 },
      { note: 'F#3', left: 140 },
      { note: 'G#3', left: 178 },
      { note: 'A#3', left: 216 },
      { note: 'C#4', left: 292 },
      { note: 'D#4', left: 330 },
      { note: 'F#4', left: 406 },
      { note: 'G#4', left: 444 },
      { note: 'A#4', left: 482 },
      { note: 'C#5', left: 558 },
      { note: 'D#5', left: 596 },
      { note: 'F#5', left: 672 }
    ];

    const wrapper = document.createElement('div');
    wrapper.className = 'mini-piano-keys';

    whiteNotes.forEach(n => {
      const midi = MidiInputEngine.noteNameToMidi(n);
      const key = document.createElement('div');
      key.className = 'mini-white-key';
      key.dataset.midi = String(midi);
      key.textContent = this.formatNoteLabel(n);
      key.addEventListener('mousedown', () => this.pressVirtualMiniKey(midi));
      key.addEventListener('mouseup', () => this.releaseVirtualMiniKey(midi));
      key.addEventListener('mouseleave', () => this.releaseVirtualMiniKey(midi));
      wrapper.appendChild(key);
    });

    blackOffsets.forEach(b => {
      const midi = MidiInputEngine.noteNameToMidi(b.note);
      const key = document.createElement('div');
      key.className = 'mini-black-key';
      key.dataset.midi = String(midi);
      key.style.left = `${b.left}px`;
      key.addEventListener('mousedown', () => this.pressVirtualMiniKey(midi));
      key.addEventListener('mouseup', () => this.releaseVirtualMiniKey(midi));
      key.addEventListener('mouseleave', () => this.releaseVirtualMiniKey(midi));
      wrapper.appendChild(key);
    });

    container.innerHTML = '';
    container.appendChild(wrapper);
    this.updateMiniPianoHighlights();
  }

  pressVirtualMiniKey(midi) {
    if (this.pressedMidiNotes.has(midi)) return;
    this.pressedMidiNotes.add(midi);
    this.updateMiniPianoHighlights();
    const info = MidiInputEngine.midiToNoteInfo(midi);
    if (window.pianoAudio) {
      window.pianoAudio.playNote(info.freq, 1.1, 0.75);
    }
    this.handleIncomingNoteOn(midi, info, true);
  }

  releaseVirtualMiniKey(midi) {
    if (!this.pressedMidiNotes.has(midi)) return;
    this.pressedMidiNotes.delete(midi);
    this.lastNoteOffMap.set(midi, performance.now());
    this.updateMiniPianoHighlights();
    this.handleIncomingNoteOff(midi);
  }

  updateMiniPianoHighlights() {
    const container = document.getElementById('beyer-mini-piano');
    if (!container) return;

    const targetMidis = (!this.isCompleted && this.showTargetKeyHint && this.activeSteps[this.currentStepIdx])
      ? this.activeSteps[this.currentStepIdx].expectedMidis
      : [];

    container.querySelectorAll('[data-midi]').forEach(el => {
      const m = parseInt(el.dataset.midi, 10);
      el.classList.toggle('pressed', this.pressedMidiNotes.has(m));
      el.classList.toggle('target-hint', targetMidis.includes(m));
    });
  }

  flashMiniKey(midi, cls) {
    const el = document.querySelector(`#beyer-mini-piano [data-midi="${midi}"]`);
    if (!el) return;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 260);
  }
}

window.beyerPractice = new BeyerPracticeEngine();
