/**
 * WEB MIDI API ENGINE
 * Connects to digital pianos / MIDI keyboards and dispatches Note On / Note Off events.
 */

class MidiInputEngine {
  constructor() {
    this.midiAccess = null;
    this.inputs = [];
    this.activeInputId = null;
    this.isSupported = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
    this.status = this.isSupported ? 'disconnected' : 'unsupported'; // 'unsupported' | 'disconnected' | 'connected' | 'denied'
    this.noteOnListeners = new Set();
    this.noteOffListeners = new Set();
    this.statusListeners = new Set();
  }

  /**
   * Request MIDI access from browser
   * @returns {Promise<boolean>}
   */
  async connect() {
    if (!this.isSupported) {
      this.setStatus('unsupported');
      return false;
    }

    try {
      this.midiAccess = await navigator.requestMIDIAccess({ sysex: false });
      this.midiAccess.onstatechange = () => this.refreshInputs();
      this.refreshInputs();
      return true;
    } catch (err) {
      console.warn('Web MIDI access denied or failed:', err);
      this.setStatus('denied');
      return false;
    }
  }

  refreshInputs() {
    if (!this.midiAccess) return;

    const prevInputs = Array.from(this.midiAccess.inputs.values());
    this.inputs = prevInputs.map(input => ({
      id: input.id,
      name: input.name || 'MIDI Piyano',
      manufacturer: input.manufacturer || '',
      state: input.state,
      raw: input
    }));

    // Detach old handlers
    prevInputs.forEach(input => {
      input.onmidimessage = null;
    });

    if (this.inputs.length === 0) {
      this.activeInputId = null;
      this.setStatus('disconnected');
      return;
    }

    // Keep previous selection if still present, otherwise pick first connected
    const stillExists = this.inputs.find(i => i.id === this.activeInputId);
    const chosen = stillExists || this.inputs[0];
    this.selectInput(chosen.id);
  }

  selectInput(inputId) {
    this.inputs.forEach(item => {
      item.raw.onmidimessage = null;
    });

    const target = this.inputs.find(i => i.id === inputId);
    if (!target) {
      this.activeInputId = null;
      this.setStatus('disconnected');
      return;
    }

    this.activeInputId = target.id;
    target.raw.onmidimessage = (event) => this.handleMidiMessage(event);
    this.setStatus('connected');
  }

  handleMidiMessage(event) {
    const [statusByte, data1, data2] = event.data;
    const command = statusByte & 0xf0;
    const velocity = data2 || 0;

    // Note On (0x90) with velocity > 0
    if (command === 0x90 && velocity > 0) {
      const noteInfo = MidiInputEngine.midiToNoteInfo(data1);
      noteInfo.velocity = velocity / 127;
      noteInfo.timestamp = event.timeStamp || performance.now();
      this.noteOnListeners.forEach(cb => cb(noteInfo));
      return;
    }

    // Note Off (0x80) or Note On with velocity 0
    if (command === 0x80 || (command === 0x90 && velocity === 0)) {
      const noteInfo = MidiInputEngine.midiToNoteInfo(data1);
      noteInfo.timestamp = event.timeStamp || performance.now();
      this.noteOffListeners.forEach(cb => cb(noteInfo));
    }
  }

  onNoteOn(callback) {
    this.noteOnListeners.add(callback);
    return () => this.noteOnListeners.delete(callback);
  }

  onNoteOff(callback) {
    this.noteOffListeners.add(callback);
    return () => this.noteOffListeners.delete(callback);
  }

  onStatusChange(callback) {
    this.statusListeners.add(callback);
    return () => this.statusListeners.delete(callback);
  }

  setStatus(newStatus) {
    this.status = newStatus;
    const active = this.getActiveInput();
    this.statusListeners.forEach(cb => cb({
      status: this.status,
      inputs: this.inputs,
      activeInput: active
    }));
  }

  getActiveInput() {
    return this.inputs.find(i => i.id === this.activeInputId) || null;
  }

  /**
   * Convert MIDI note number (0-127, 60 = C4) to pitch, frequency, and Turkish/Anglo names
   * @param {number} midi
   */
  static midiToNoteInfo(midi) {
    const namesEn = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const namesTr = ['DO', 'DO#', 'RE', 'RE#', 'Mİ', 'FA', 'FA#', 'SOL', 'SOL#', 'LA', 'LA#', 'Sİ'];
    const pitchClass = ((midi % 12) + 12) % 12;
    const octave = Math.floor(midi / 12) - 1;
    const en = `${namesEn[pitchClass]}${octave}`;
    const tr = `${namesTr[pitchClass]} (${octave})`;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    return {
      midi,
      en,
      tr,
      pitchNameEn: namesEn[pitchClass],
      pitchNameTr: namesTr[pitchClass],
      octave,
      freq
    };
  }

  /**
   * Convert note name like 'C4', 'F#4', 'Bb3' to MIDI number
   * @param {string} noteName
   * @returns {number}
   */
  static noteNameToMidi(noteName) {
    const map = {
      C: 0, 'C#': 1, Db: 1,
      D: 2, 'D#': 3, Eb: 3,
      E: 4,
      F: 5, 'F#': 6, Gb: 6,
      G: 7, 'G#': 8, Ab: 8,
      A: 9, 'A#': 10, Bb: 10,
      B: 11
    };
    const match = /^([A-G](?:#|b)?)(-?\d+)$/.exec(noteName.trim());
    if (!match) return 60;
    const semitone = map[match[1]];
    const octave = parseInt(match[2], 10);
    return (octave + 1) * 12 + semitone;
  }
}

window.midiEngine = new MidiInputEngine();
