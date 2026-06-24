let audioContext = null
let repeatTimer = null
let activeNodes = []

function getContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioContext
}

function clearNodes() {
  activeNodes.forEach((node) => {
    try {
      node.stop?.()
      node.disconnect?.()
    } catch {
      // already stopped
    }
  })
  activeNodes = []
}

export function stopAlarmSound() {
  if (repeatTimer) {
    clearInterval(repeatTimer)
    repeatTimer = null
  }
  clearNodes()
}

async function ensureRunning() {
  const ctx = getContext()
  if (ctx.state === 'suspended') {
    await ctx.resume()
  }
  return ctx
}

function playBeep() {
  const ctx = getContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.value = 880
  gain.gain.value = 0.22

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + 0.18)
  activeNodes.push(osc)
}

function playRadar() {
  const ctx = getContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'triangle'
  gain.gain.value = 0.2
  osc.connect(gain)
  gain.connect(ctx.destination)

  const now = ctx.currentTime
  osc.frequency.setValueAtTime(520, now)
  osc.frequency.exponentialRampToValueAtTime(1040, now + 0.55)
  osc.frequency.exponentialRampToValueAtTime(520, now + 1.1)

  osc.start(now)
  osc.stop(now + 1.1)
  activeNodes.push(osc)
}

function playOnce(tone) {
  if (tone === 'Beep') playBeep()
  if (tone === 'Radar') playRadar()
}

/** Short preview when picking a sound in the form */
export async function previewAlarmSound(tone) {
  stopAlarmSound()
  if (!tone || tone === 'None') return

  await ensureRunning()
  playOnce(tone)
}

/** Loop alarm sound until stopAlarmSound is called */
export async function playAlarmSound(tone) {
  stopAlarmSound()
  if (!tone || tone === 'None') return

  await ensureRunning()
  playOnce(tone)

  repeatTimer = window.setInterval(
    () => playOnce(tone),
    tone === 'Beep' ? 1200 : 1800,
  )
}

/** Call once so browser audio unlocks after first tap/click */
export function unlockAudio() {
  ensureRunning().catch(() => {})
}
