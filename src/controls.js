import { gamePoint, viewport } from './display.js'

// All distances, including knob radius, are in CSS pixels.
export function joystick(ox, oy, radius, width, height) {
  const followDistance = 1.25 * radius
  const clamp = (x, size) => Math.max(radius + 2, Math.min(size - radius - 2, x))
  return (px, py) => {
    const dx = px - ox,
      dy = py - oy
    const length = Math.hypot(dx, dy)
    const norm = 1 / Math.max(length, radius)
    const x = dx * norm,
      y = dy * norm
    // Keep the base still for a little extra travel past the rim.
    if (length > followDistance) {
      ox = px - x * followDistance
      oy = py - y * followDistance
    }
    const magnitude = Math.min(1, length / radius)
    const strength = magnitude < 0.095 ? 0 : (magnitude - 0.095) / (0.905 * magnitude)
    return {
      left: clamp(ox, width),
      top: clamp(oy, height),
      knobX: x * radius,
      knobY: y * radius,
      x: x * strength,
      z: y * strength,
    }
  }
}

export function controls(canvas, tap) {
  const stick = document.querySelector('#stick'),
    knob = stick.firstElementChild
  const keys = new Set(),
    valid = /^(Key[WASD]|Arrow(Up|Down|Left|Right))$/
  let start, dragged
  let pointer = null,
    track,
    view,
    radius,
    axis
  function release() {
    pointer = null
    axis = track = null
    stick.classList.remove('active')
    view = viewport()
    const short = Math.min(view.width, view.height)
    radius = Math.min(short * 0.13, Math.max(36, Math.min(70, short * 0.108)))
    stick.style.setProperty('--size', radius * 2 + 'px')
  }
  release()
  function reset() {
    release()
    keys.clear()
  }
  addEventListener('keydown', (e) => {
    if (canvas.inert || !valid.test(e.code) || e.ctrlKey || e.metaKey || e.altKey) return
    e.preventDefault()
    keys.add(e.code)
  })
  addEventListener('keyup', (e) => keys.delete(e.code))
  canvas.addEventListener('suspendinput', reset)
  addEventListener('blur', reset)
  addEventListener('resize', reset)
  document.addEventListener('visibilitychange', reset)
  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
  canvas.addEventListener('pointerdown', (e) => {
    if (canvas.inert || e.button !== 0) return
    if (pointer !== null) {
      tap(e)
      return
    }
    start = e
    dragged = false
    const [x, y] = gamePoint(e, view)
    pointer = e.pointerId
    canvas.setPointerCapture(pointer)
    track = joystick(x, y, radius, view.width, view.height)
    move(e)
  })
  function move(e) {
    if (pointer !== e.pointerId) return
    if (Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) > 8) dragged = true
    if (!dragged) return
    stick.classList.add('active')
    axis = track(...gamePoint(e, view))
    stick.style.left = axis.left + 'px'
    stick.style.top = axis.top + 'px'
    knob.style.transform = 'translate(' + axis.knobX + 'px,' + axis.knobY + 'px)'
  }
  canvas.addEventListener('pointermove', move)
  for (const type of ['lostpointercapture', 'pointerup', 'pointercancel'])
    canvas.addEventListener(type, (e) => {
      if (pointer === e.pointerId) {
        release()
        if (type === 'pointerup' && !dragged) tap(e)
      }
    })
  const key = (a, b) => +(keys.has('Key' + a) || keys.has('Arrow' + b))
  return () => {
    const x = key('D', 'Right') - key('A', 'Left'),
      z = key('S', 'Down') - key('W', 'Up')
    if (x || z) {
      const len = Math.hypot(x, z)
      return [x / len, z / len]
    }
    return axis ? [axis.x, axis.z] : [0, 0]
  }
}
