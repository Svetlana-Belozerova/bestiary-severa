// Фоновая зацикленная музыка (assets/bgm.mp3), озвучка карточек и звуковые эффекты (Web Audio API)
class ForestAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmAudio = null;
    this.bgmBaseVolume = 0.42;
    this.bgmDuckVolume = 0.08;
    this.bgmFadeTimer = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.voiceEnabled = true;
    this.currentVoiceAudio = null;
    this.voiceCache = new Map();

    this.scale = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 523.25, 587.33];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.7;
      this.masterGain.connect(this.ctx.destination);
    }

    if (!this.bgmAudio) {
      this.bgmAudio = new Audio('assets/bgm.mp3');
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = 0;
    }
  }

  fadeBgmTo(targetVol, durationMs = 700) {
    if (!this.bgmAudio) return;
    clearInterval(this.bgmFadeTimer);
    const startVol = this.bgmAudio.volume;
    const steps = 20;
    const stepMs = Math.max(16, durationMs / steps);
    let step = 0;

    this.bgmFadeTimer = setInterval(() => {
      step++;
      const t = Math.min(1, step / steps);
      this.bgmAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
      if (t >= 1) clearInterval(this.bgmFadeTimer);
    }, stepMs);
  }

  start() {
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.isPlaying && !this.bgmAudio.paused) return Promise.resolve(true);

    if (!this.isMuted) {
      this.bgmAudio.muted = false;
      return this.bgmAudio.play().then(() => {
        this.isPlaying = true;
        this.fadeBgmTo(this.bgmBaseVolume, 1200);
        this.updateUI();
        return true;
      }).catch(() => {
        this.isPlaying = false;
        this.updateUI();
        return false;
      });
    }

    this.updateUI();
    return Promise.resolve(false);
  }

  toggleMute() {
    if (!this.isPlaying || (this.bgmAudio && this.bgmAudio.paused && !this.isMuted)) {
      this.isMuted = false;
      this.start();
      return true;
    }
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopSpeech();
      if (this.bgmAudio) this.bgmAudio.muted = true;
    } else {
      if (this.bgmAudio) {
        this.bgmAudio.muted = false;
        if (this.bgmAudio.paused) {
          this.bgmAudio.play().catch(() => {});
        }
        this.fadeBgmTo(this.bgmBaseVolume, 400);
      }
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(this.isMuted ? 0.0001 : 0.7, now + 0.3);
    this.updateUI();
    return !this.isMuted;
  }

  toggleVoice() {
    this.voiceEnabled = !this.voiceEnabled;
    if (!this.voiceEnabled) {
      this.stopSpeech();
    }
    this.updateUI();
    return this.voiceEnabled;
  }

  duckMusic(ducked) {
    if (!this.bgmAudio || !this.isPlaying || this.isMuted) return;
    this.fadeBgmTo(ducked ? this.bgmDuckVolume : this.bgmBaseVolume, 450);
  }

  preloadVoice(voiceUrl) {
    if (!voiceUrl) return null;
    let audio = this.voiceCache.get(voiceUrl);
    if (!audio) {
      audio = new Audio(voiceUrl);
      audio.preload = 'auto';
      audio.volume = 1.0;

      audio.addEventListener('play', () => {
        if (this.currentVoiceAudio === audio) this.duckMusic(true);
      });
      audio.addEventListener('ended', () => {
        if (this.currentVoiceAudio === audio) {
          this.currentVoiceAudio = null;
          this.duckMusic(false);
        }
      });
      audio.addEventListener('error', () => {
        if (this.currentVoiceAudio === audio) {
          this.currentVoiceAudio = null;
          this.duckMusic(false);
        }
      });

      audio.load();
      this.voiceCache.set(voiceUrl, audio);
    }
    return audio;
  }

  speakCard(voiceUrl) {
    if (!this.voiceEnabled || this.isMuted || !voiceUrl) return;
    this.stopSpeech();

    const audio = this.preloadVoice(voiceUrl);
    if (!audio) return;

    if (audio.currentTime > 0) audio.currentTime = 0;
    this.currentVoiceAudio = audio;

    audio.play().catch(() => {
      this.duckMusic(false);
    });
  }

  stopSpeech() {
    if (this.currentVoiceAudio) {
      this.currentVoiceAudio.pause();
      this.currentVoiceAudio.currentTime = 0;
      this.currentVoiceAudio = null;
    }
    this.duckMusic(false);
  }

  playHarpNote(freq, duration = 2.0, volume = 0.1) {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(500, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playCardDeal() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.14);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1500;
    filter.Q.value = 0.9;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.16;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);

    setTimeout(() => {
      const f = this.scale[5 + Math.floor(Math.random() * 5)];
      this.playHarpNote(f, 1.4, 0.06);
    }, 240);
  }

  playWoodClick() {
    if (!this.ctx) this.start();
    if (this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.085);

    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.1);

    const len = Math.floor(this.ctx.sampleRate * 0.025);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;

    const nGain = this.ctx.createGain();
    nGain.gain.value = 0.22;

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);
  }

  playPortalChime() {
    if (!this.ctx) this.start();
    if (this.isMuted) return;
    [293.66, 349.23, 440.0, 587.33].forEach((f, i) => {
      setTimeout(() => this.playHarpNote(f, 2.0, 0.09), i * 95);
    });
  }

  // Зловещий смешок лесного монстра при краже кнопки (без приглушения фоновой музыки)
  playMonsterLaugh() {
    if (!this.ctx) this.start();
    if (this.isMuted) return;
    const laugh = new Audio('assets/monster_laugh.mp3');
    laugh.volume = 0.95;
    laugh.play().catch(() => {});
  }

  playWindGust() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const dur = 3.2;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.03 * white) / 1.03;
      last = data[i];
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.exponentialRampToValueAtTime(980, now + 0.75);
    filter.frequency.exponentialRampToValueAtTime(300, now + dur);
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.45, now + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);

    [440.0, 392.0, 329.63, 293.66].forEach((f, i) => {
      setTimeout(() => this.playHarpNote(f, 2.0, 0.08), 180 + i * 110);
    });
  }

  updateUI() {
    const soundOnSvg = '<svg viewBox="0 0 24 24" class="stone-icon"><path d="M4 9v6h4l5 4V5L8 9H4zm11.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zm2.5 0c0 3.04-1.72 5.67-4.25 6.96v-2.16A5.002 5.002 0 0016 12c0-2.06-1.24-3.83-3.25-4.8V5.04C16.28 6.33 18 8.96 18 12z"/></svg>';
    const soundOffSvg = '<svg viewBox="0 0 24 24" class="stone-icon"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3l2.5-2.5-1.4-1.4L15.1 10.6l-2.5-2.5-1.4 1.4 2.5 2.5-2.5 2.5 1.4 1.4 2.5-2.5 2.5 2.5 1.4-1.4-2.5-2.5z"/></svg>';
    const voiceOnSvg = '<svg viewBox="0 0 24 24" class="stone-icon"><path d="M12 14a3 3 0 003-3V6a3 3 0 00-6 0v5a3 3 0 003 3zm5-3a1 1 0 10-2 0 3 3 0 01-6 0 1 1 0 10-2 0 5 5 0 004 4.9V19H9a1 1 0 100 2h6a1 1 0 100-2h-2v-3.1A5 5 0 0017 11z"/></svg>';
    const voiceOffSvg = '<svg viewBox="0 0 24 24" class="stone-icon"><path d="M15 11V6a3 3 0 00-5.4-1.8l5.3 5.3c.06-.16.1-.33.1-.5zm4 0a1 1 0 10-2 0c0 .7-.15 1.37-.4 1.98l1.5 1.5A6.96 6.96 0 0019 11zM4.27 3L3 4.27l6 6V11a3 3 0 003 3c.53 0 1.03-.14 1.46-.38l1.52 1.52A4.96 4.96 0 0113 15.9V19h2a1 1 0 110 2H9a1 1 0 110-2h2v-3.1a5 5 0 01-4-4.9 1 1 0 112 0 3 3 0 002.18 2.88l.95.95L4.27 3z"/></svg>';

    const btns = document.querySelectorAll('.sound-toggle-btn');
    btns.forEach((btn) => {
      const active = !this.isMuted && this.isPlaying;
      btn.classList.toggle('is-on', active);
      btn.innerHTML = active ? soundOnSvg : soundOffSvg;
    });
    const voiceBtns = document.querySelectorAll('.voice-toggle-btn');
    voiceBtns.forEach((btn) => {
      const vActive = this.voiceEnabled && !this.isMuted;
      btn.classList.toggle('is-on', vActive);
      btn.innerHTML = vActive ? voiceOnSvg : voiceOffSvg;
    });
  }
}

window.forestAudio = new ForestAudioEngine();
