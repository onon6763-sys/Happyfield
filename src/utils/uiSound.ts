let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (audioCtx) return audioCtx;
  const Ctx =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext})
      .webkitAudioContext;
  if (!Ctx) return null;
  try {
    audioCtx = new Ctx();
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Synthesizes a subtle, refined UI tick/pop (50ms) via the Web Audio API.
 * Uses a fast sine pitch drop layered with a whisper-quiet triangle transient.
 */
export function playSoftClick(variant: 'default' | 'toggle' = 'default'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  try {
    const now = ctx.currentTime;
    const duration = variant === 'toggle' ? 0.058 : 0.048;

    // Warm primary sine body
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const startFreq = variant === 'toggle' ? 680 : 560;
    const endFreq = variant === 'toggle' ? 420 : 280;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(variant === 'toggle' ? 0.055 : 0.042, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.005);

    // Subtle crisp upper triangle transient (gentle tactile click)
    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = 'triangle';
    tickOsc.frequency.setValueAtTime(startFreq * 2.1, now);
    tickOsc.frequency.exponentialRampToValueAtTime(startFreq * 1.15, now + 0.018);

    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(0.016, now + 0.002);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

    tickOsc.connect(tickGain);
    tickGain.connect(ctx.destination);
    tickOsc.start(now);
    tickOsc.stop(now + 0.024);
  } catch {
    // Silently ignore if browser blocks audio playback
  }
}
