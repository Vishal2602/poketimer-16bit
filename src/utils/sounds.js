// 8-bit sound generation using Web Audio API
let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

// Play a simple square wave tone
function playTone(frequency, duration, volume = 0.3) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn('Audio playback failed:', e);
  }
}

// Short blip for button presses
export function playBlip() {
  playTone(440, 0.08, 0.2);
}

// Menu selection sound (two-tone blip)
export function playSelect() {
  playTone(523, 0.06, 0.2);
  setTimeout(() => playTone(659, 0.08, 0.2), 60);
}

// Start timer sound (rising tone)
export function playStart() {
  playTone(330, 0.1, 0.25);
  setTimeout(() => playTone(440, 0.1, 0.25), 100);
  setTimeout(() => playTone(523, 0.15, 0.25), 200);
}

// Stop timer sound (falling tone)
export function playStop() {
  playTone(440, 0.08, 0.2);
  setTimeout(() => playTone(330, 0.1, 0.2), 80);
}

// Reset sound
export function playReset() {
  playTone(523, 0.05, 0.2);
  setTimeout(() => playTone(392, 0.08, 0.2), 50);
}

// Victory fanfare when timer completes
export function playVictory() {
  const melody = [
    { freq: 523, delay: 0 },     // C5
    { freq: 659, delay: 150 },   // E5
    { freq: 784, delay: 300 },   // G5
    { freq: 1047, delay: 450 },  // C6
    { freq: 784, delay: 600 },   // G5
    { freq: 1047, delay: 750 },  // C6
  ];

  melody.forEach(({ freq, delay }) => {
    setTimeout(() => playTone(freq, 0.2, 0.3), delay);
  });
}

// Tick sound for low time warning
export function playTick() {
  playTone(880, 0.03, 0.15);
}

// Toggle sound (mute/unmute)
export function playToggle() {
  playTone(392, 0.06, 0.15);
}
