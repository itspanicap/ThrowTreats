export function controls(canvas) {
  const stick = document.querySelector('#stick'),
    knob = stick.firstElementChild
  const keys = new Set(),
    valid = /^(Key[WASD]|Arrow(Up|Down|Left|Right))$/
  let pointer = null,
    ox,
    oy,
    x = 0,
    z = 0,
    radius
  function release() {
    pointer = null
    x = z = 0
    stick.classList.remove('active')
  }
  function reset() {
    release()
    keys.clear()
  }
  addEventListener('keydown', (e) => {
    if (!valid.test(e.code) || e.ctrlKey || e.metaKey || e.altKey) return
    e.preventDefault()
    keys.add(e.code)
  })
  addEventListener('keyup', (e) => keys.delete(e.code))
  addEventListener('blur', reset)
  addEventListener('resize', reset)
  document.addEventListener('visibilitychange', reset)
  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
  canvas.addEventListener('pointerdown', (e) => {
    if (pointer !== null || e.button !== 0) return
    pointer = e.pointerId
    canvas.setPointerCapture(pointer)
    radius = Math.min(innerWidth, innerHeight) * (e.pointerType === 'mouse' ? 0.086 : 0.13)
    ox = e.clientX
    oy = e.clientY
    stick.style.setProperty('--size', radius * 2 + 'px')
    stick.classList.add('active')
    move(e)
  })
  function move(e) {
    if (pointer !== e.pointerId) return
    const dx = e.clientX - ox,
      dz = e.clientY - oy
    const length = Math.hypot(dx, dz)
    const f = 1 / Math.max(length, radius * 0.77)
    x = dx * f
    z = dz * f
    if (length > radius * 1.5) {
      ox = e.clientX - x * radius * 1.5
      oy = e.clientY - z * radius * 1.5
    }
    stick.style.left = ox + 'px'
    stick.style.top = oy + 'px'
    knob.style.transform = 'translate(' + x * 69 + '%,' + z * 69 + '%)'
  }
  canvas.addEventListener('pointermove', move)
  for (const type of ['lostpointercapture', 'pointerup', 'pointercancel']) {
    canvas.addEventListener(type, (e) => {
      if (pointer === e.pointerId) release()
    })
  }
  const key = (a, b) => +(keys.has('Key' + a) || keys.has('Arrow' + b))
  return () => {
    const X = key('D', 'Right') - key('A', 'Left'),
      Z = key('S', 'Down') - key('W', 'Up')
    if (X || Z) {
      const l = Math.hypot(X, Z)
      return [X / l, Z / l]
    }
    const length = Math.hypot(x, z)
    if (length < 0.092) return [0, 0]
    const f = (length - 0.092) / (0.908 * length)
    return [x * f, z * f]
  }
}
