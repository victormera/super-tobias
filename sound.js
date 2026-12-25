/*
 * Super Tobias (Jogos do Tobias) — Efeitos sonoros (Web Audio API)
 * Criado com Google Antigravity
 * Motor utilizado nesta atualização/publicação: Gemini Helium (Medium)
 */
// Sons suaves via Web Audio API (100% offline, sem arquivos externos)
window.SoundFX = (() => {
  let ctx = null;
  let muted = localStorage.getItem('tobias_muted') === '1';

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, start, dur, type = 'sine', vol = 0.14) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + start);
    gain.gain.setValueAtTime(0.0001, c.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(vol, c.currentTime + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + start);
    osc.stop(c.currentTime + start + dur + 0.03);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      localStorage.setItem('tobias_muted', muted ? '1' : '0');
      if (!muted) tone(523.25, 0, 0.12, 'triangle', 0.12);
      return muted;
    },
    unlock: () => ensureCtx(),
    tap: () => tone(440, 0, 0.06, 'sine', 0.08),
    pickup: () => tone(392, 0, 0.08, 'triangle', 0.09),
    snap: () => {
      tone(523.25, 0, 0.1, 'triangle', 0.13);
      tone(659.25, 0.07, 0.14, 'triangle', 0.13);
    },
    nope: () => {
      tone(260, 0, 0.1, 'sine', 0.08);
      tone(220, 0.08, 0.12, 'sine', 0.07);
    },
    win: () => {
      tone(523.25, 0.0, 0.15, 'triangle', 0.15);
      tone(659.25, 0.12, 0.15, 'triangle', 0.15);
      tone(783.99, 0.24, 0.18, 'triangle', 0.15);
      tone(1046.5, 0.38, 0.38, 'triangle', 0.16);
    }
  };
})();
