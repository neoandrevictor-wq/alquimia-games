/* Scheduling is local to the puzzles. Portal controls keep their own clock. */
window.PuzzleSession = function PuzzleSession(id) {
  let paused = true
  let menuPaused = true
  let started = false
  let nextTimer = 0
  const timers = new Map()
  const animations = new Set()
  const prefix = 'alquimia-opcoes-' + id + '-'

  function arm(timer) {
    timer.since = performance.now()
    timer.handle = window.setTimeout(() => {
      timers.delete(timer.id)
      timer.run()
    }, timer.remaining)
  }
  function setTimer(run, delay) {
    const timer = { id: ++nextTimer, run, remaining: delay }
    timers.set(timer.id, timer)
    if (!paused) arm(timer)
    return timer.id
  }
  function clearTimer(id) {
    window.clearTimeout(timers.get(id)?.handle)
    timers.delete(id)
  }
  function freeze() {
    if (paused) return
    paused = true
    for (const timer of timers.values()) {
      window.clearTimeout(timer.handle)
      timer.remaining = Math.max(0, timer.remaining - (performance.now() - timer.since))
    }
    for (const animation of document.getAnimations?.() || []) {
      if (animation.playState !== 'running') continue
      const target = animation.effect?.target
      if (!target?.closest('.app,.flying,.match-spark,.confetti,.stream,.floating-bottle')) continue
      animation.pause()
      animations.add(animation)
    }
  }
  function thaw() {
    if (!paused) return
    paused = false
    for (const timer of timers.values()) arm(timer)
    for (const animation of animations) {
      if (animation.effect?.target?.isConnected) animation.play()
      else animation.cancel()
    }
    animations.clear()
  }
  function updateClock() {
    if (menuPaused || document.hidden) freeze()
    else thaw()
  }
  function pause() { menuPaused = true; updateClock() }
  function resume() { menuPaused = false; updateClock() }
  document.addEventListener('visibilitychange', updateClock)
  function reset() {
    for (const id of timers.keys()) clearTimer(id)
    document.querySelectorAll('.floating-bottle,.stream,.confetti,.flying,.match-spark').forEach(node => {
      for (const animation of node.getAnimations?.() || []) {
        animations.delete(animation)
        animation.cancel()
      }
      node.remove()
    })
  }
  function read(key, fallback) {
    try { return localStorage.getItem(prefix + key) ?? fallback } catch { return fallback }
  }
  function select(container, label, values, value, update) {
    const row = document.createElement('label')
    const field = document.createElement('select')
    row.append(document.createTextNode(label), field)
    for (const [key, text] of values) field.add(new Option(text, key))
    field.value = value
    field.onchange = () => update(field.value)
    container.append(row)
  }
  return {
    pause, resume, reset, setTimer, clearTimer, select, read,
    readProgress(key) {
      try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
    },
    get active() { return started && !paused },
    get started() { return started },
    start() { started = true; resume() },
    store(key, value) { try { localStorage.setItem(prefix + key, value) } catch {} }
  }
}
