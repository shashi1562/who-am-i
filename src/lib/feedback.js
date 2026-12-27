// Tiny WebAudio blips + haptics. No asset files, no autoplay policy trouble:
// the context is only created on the first real user gesture.
let ctx = null
let muted = false

export function setMuted(value) {
  muted = value
}
export function isMuted() {
  return muted
}

function audio() {
  if (muted) return null
  if (!ctx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return null
    ctx = new Ctx()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function blip(freq, duration = 0.09, type = 'triangle', gain = 0.06) {
  const ac = audio()
  if (!ac) return
  const osc = ac.createOscillator()
  const amp = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, ac.currentTime)
  amp.gain.setValueAtTime(0.0001, ac.currentTime)
  amp.gain.exponentialRampToValueAtTime(gain, ac.currentTime + 0.012)
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration)
  osc.connect(amp).connect(ac.destination)
  osc.start()
  osc.stop(ac.currentTime + duration + 0.02)
}

function buzz(pattern) {
  if (muted) return
  if (navigator.vibrate) navigator.vibrate(pattern)
}

export const sfx = {
  tap: () => {
    blip(520, 0.05, 'square', 0.035)
    buzz(8)
  },
  yes: () => {
    blip(660, 0.08)
    buzz(12)
  },
  no: () => {
    blip(300, 0.1, 'sawtooth', 0.045)
    buzz(18)
  },
  maybe: () => {
    blip(460, 0.08, 'sine', 0.05)
    buzz(10)
  },
  reveal: () => {
    blip(392, 0.1)
    setTimeout(() => blip(523, 0.14), 90)
    buzz([14, 50, 20])
  },
  solved: () => {
    ;[523, 659, 784, 1047].forEach((f, i) => setTimeout(() => blip(f, 0.16), i * 85))
    buzz([24, 60, 24, 60, 50])
  },
  failed: () => {
    ;[330, 262, 196].forEach((f, i) => setTimeout(() => blip(f, 0.2, 'sawtooth', 0.05), i * 110))
    buzz([40, 70, 90])
  },
  tick: () => blip(880, 0.04, 'square', 0.028),
}
