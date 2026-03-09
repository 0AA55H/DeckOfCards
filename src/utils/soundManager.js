let audioContext = null

function getContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioContext
}

export function resumeAudio() {
  const ctx = getContext()
  if (ctx.state === 'suspended') {
    ctx.resume()
  }
}

function playTone(frequency, duration, { type = 'sine', gain = 0.3, delay = 0 } = {}) {
  const ctx = getContext()
  const osc = ctx.createOscillator()
  const vol = ctx.createGain()
  osc.type = type
  osc.frequency.value = frequency
  vol.gain.value = gain
  osc.connect(vol)
  vol.connect(ctx.destination)
  const start = ctx.currentTime + delay
  osc.start(start)
  vol.gain.setValueAtTime(gain, start)
  vol.gain.exponentialRampToValueAtTime(0.001, start + duration)
  osc.stop(start + duration)
}

export function playCardDraw() {
  playTone(600, 0.05, { gain: 0.15 })
}

export function playSnapValue() {
  playTone(523, 0.15, { type: 'sine', gain: 0.3, delay: 0 })
  playTone(784, 0.15, { type: 'sine', gain: 0.3, delay: 0.15 })
}

export function playSnapSuit() {
  playTone(440, 0.15, { type: 'triangle', gain: 0.3, delay: 0 })
  playTone(880, 0.15, { type: 'triangle', gain: 0.3, delay: 0.15 })
}

export function playGameOver() {
  playTone(784, 0.2, { gain: 0.25, delay: 0 })
  playTone(659, 0.2, { gain: 0.25, delay: 0.2 })
  playTone(523, 0.2, { gain: 0.25, delay: 0.4 })
}

export function playShuffle() {
  for (let i = 0; i < 7; i++) {
    const freq = 400 + Math.random() * 400
    playTone(freq, 0.03, { gain: 0.12, delay: i * 0.055 })
  }
}
