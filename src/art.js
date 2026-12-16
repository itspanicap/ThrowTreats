import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Sculpt, cos, sin, TAU, rand, tint, enamel, matte, vec } from './mesh.js'
import { star } from './gifts.js'

const blocks = new Map()
export const snow = 0xf6fdff,
  gold = 0xffb413,
  red = 0xe51c3b,
  navy = 0x292855
export const sweets = [0xff3959, 0xffbc12, 0x32d5d9, 0xff6eb2, 0xa856fd]
export class Art extends Sculpt {
  box(x, y, z, w, h, d, c, r = 0.06, rx = 0, ry = 0, rz = 0) {
    r = r < 0.044 || Math.min(w, h, d) < 0.154 ? 0 : Math.min(w * 0.49, h * 0.49, d * 0.49, r)
    const key = [w, h, d, r].join()
    if (!blocks.has(key))
      blocks.set(key, r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d).toNonIndexed())
    const a = blocks.get(key).attributes.position,
      m = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z)
    const v = vec(),
      n = vec(),
      normals = blocks.get(key).attributes.normal
    const base = this.positions.length / 3
    this.custom ??= []
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i).applyMatrix4(m)
      n.fromBufferAttribute(normals, i).transformDirection(m)
      this.indices.push(this.point(v.x, v.y, v.z, c))
      this.custom.push(base + i, n.x, n.y, n.z)
    }
    return this
  }
  geometry() {
    const g = super.geometry()
    const a = this.custom ?? []
    for (let i = 0; i < a.length; i += 4) g.attributes.normal.setXYZ(a[i], a[i + 1], a[i + 2], a[i + 3])
    return g
  }
  ball(x, y, z, r, c, h = r, d = r, n = 9) {
    n = Math.min(n, r < 0.12 ? 6 : r < 0.3 ? 7 : 14)
    return this.organic(x, y, z, r, h, d, c, n, Math.ceil(n * 0.59), 0.013)
  }
  line(a, b, r, c, n = 6) {
    return this.sweep(
      [
        [...a, r],
        [...b, r],
      ],
      n,
      c,
    )
  }
  post(x, y, z, r, h, c, top = r, n = 9) {
    return this.profile(
      [
        [y, r, r, x, z],
        [y + h, top, top, x, z],
      ],
      n,
      c,
    )
  }
  attach(parent, x = 0, y = 0, z = 0, rot = 0, mat = enamel) {
    const m = this.mesh(mat)
    m.position.set(x, y, z)
    m.rotation.y = rot
    parent.add(m)
    return m
  }
}
export function emblem(a, x, y, z, r, c = gold) {
  const j = a.positions.length
  star(a, 0, 0, 0, r, c, 5, 0.58)
  for (let i = j; i < a.positions.length; i += 3) {
    const v = a.positions[i + 1],
      w = a.positions[i + 2]
    a.positions[i] += x
    a.positions[i + 1] = y - w
    a.positions[i + 2] = z + v
  }
}
export function fir(a, x, z, s, lit = false) {
  a.post(x, 0, z, 0.179 * s, 0.887 * s, 0x6f3a25)
  for (let j = 0; j < 4; j++) {
    const y = (0.481 + j * 0.664) * s,
      w = (1.113 - j * 0.178) * s,
      h = (1.453 - j * 0.087) * s
    const branches = [0x005547, 0x046458, 0x008466, 0x029c71][j]
    const drape = (t) => 0.078 * s * cos(7 * t + j * 1.6)
    for (let k = 0; k < 2; k++) {
      const color = k ? snow : branches
      const radius = k
        ? [0.56, 0.87, 0.902, 0.82, 0.56, 0.207, 0.062, 0.012]
        : [0.38, 0.973, 1, 0.926, 0.56, 0.207, 0.062, 0.012]
      const v = [0.055, 0, 0.088, 0.196, 0.426, 0.752, 0.951, 1]
      a.surface(8, 21, (i, t) => {
        const wave = drape(t) * (1 - v[i])
        const r = radius[i] * w * (1 + wave * 0.49)
        return [
          x + r * cos(t),
          y + (k ? 0.236 * s : 0) + h * v[i] + wave * (k ? 1.4 : 1),
          z + r * sin(t),
          tint(color, [0.47, 0.67, 0.82, 0.96, 1.03, 1.06, 1.12, 1.13][i]),
        ]
      })
    }
    if (lit) {
      const n = 11 - j * 2
      for (let k = 0; k < n; k++) {
        const t = (k * TAU) / n + 0.26 * j,
          wave = drape(t)
        const px = x + w * cos(t) * 0.987,
          pz = z + w * sin(t) * 0.987
        const py = y + s * 0.138 + wave
        const size = s * (k % 2 ? 0.112 : 0.139)
        a.ball(px, py, pz, size, [red, gold, 0x00ddda, gold, 0xf33551][k % 5])
        a.ball(
          px - size * 0.29,
          py + 0.4 * size,
          pz + 0.818 * size,
          size * 0.227,
          0xfff3cc,
          size * 0.285,
          size * 0.128,
          6,
        )
      }
    }
  }
  if (lit) emblem(a, x, s * 3.903, z, s * 0.426)
}
export function present(a, x, z, s, c, rib) {
  a.box(x, s * 0.43, z, s, s * 0.86, s, c).box(x, s * 0.79, z, s * 1.08, s * 0.23, s * 1.08, c)
  a.box(x, s * 0.46, z, s * 0.2, 0.93 * s, 1.1 * s, rib, 0.025).box(
    x,
    s * 0.46,
    z,
    1.1 * s,
    s * 0.93,
    s * 0.2,
    rib,
    0.025,
  )
  for (const d of [-1, 1])
    a.sweep(
      [
        [x, s * 0.94, z, 0.055],
        [x + d * s * 0.23, s * 1.12, z, 0.065],
        [x + d * s * 0.3, s * 0.99, z, 0.055],
        [x, s * 0.94, z, 0.05],
      ],
      7,
      rib,
    )
}
export function snowman(a, x, z) {
  a.ball(x, 0.65, z, 0.79, snow, 0.72, 0.77, 16).ball(x, 1.61, z, 0.586, snow, 0.56, 0.586, 16)
  a.post(x, 1.12, z, 0.54, 0.21, red, 0.55, 24)
  a.box(x - 0.25, 0.933, z + 0.595, 0.213, 0.62, 0.12, red, 0.05, -0.41, 0, -0.26)
  for (const d of [-1, 1]) {
    a.ball(x + 0.21 * d, 1.72, z + 0.532, 0.067, navy)
    a.ball(x + 0.35 * d, 1.58, z + 0.47, 0.09, 0xff8897, 0.055, 0.03)
    a.line([x + d * 0.61, 0.85, z], [x + d * 1.13, 1.4, z], 0.055, 0x823542)
    a.ball(x + d * 1.12, 1.4, z, 0.166, red, 0.2)
  }
  for (let k = 0; k < 2; k++) a.ball(x, 0.47 + 0.3 * k, z + 0.754, 0.075, navy)
  a.sweep(
    [
      [x, 1.57, z + 0.55, 0.106],
      [x + 0.21, 1.51, z + 0.94, 0.01],
    ],
    10,
    0xff7021,
  )
  a.post(x, 2, z, 0.66, 0.1, navy, 0.66, 20)
    .post(x, 2.05, z, 0.41, 0.53, navy, 0.47, 18)
    .post(x, 2.1, z, 0.44, 0.15, red, 0.46, 18)
  a.ball(x, 2.58, z, 0.468, snow, 0.091, 0.462)
  for (let k = -2; k <= 2; k++) a.ball(x + 0.085 * k, 1.392 + 0.018 * k * k, z + 0.539, 0.027, navy)
  for (let k = 0; k < 3; k++)
    a.box(
      x - 0.281 + k * 0.041,
      0.78 + 0.152 * k,
      z + 0.674 - 0.061 * k,
      0.217,
      0.052,
      0.026,
      0xffdf84,
      0.009,
      -0.41,
      0,
      -0.26,
    )
  a.ball(x + 0.265, 2.192, z + 0.361, 0.077, red)
  a.ball(x + 0.382, 2.243, z + 0.274, 0.065, red)
  a.ball(x + 0.386, 2.309, z + 0.241, 0.064, 0x169642, 0.128, 0.072)
}
export function festoon(a, x1, x2, y, z, sag, n) {
  const points = []
  for (let j = 0; j <= n; j++) {
    const x = x1 + ((x2 - x1) * j) / n,
      h = y - sag * sin((Math.PI * j) / n)
    points.push([x, h, z, 0.029])
    a.post(x, h - 0.118, z, 0.044, 0.12, navy)
    a.ball(x, h - 0.18, z, 0.093, [0xff2737, 0xffca06, 0x04eefc, 0xff48a7, 0x67ff34][j % 5], 0.123)
  }
  a.sweep(points, 5, navy)
}
export function dollop(a, x, y, z, r, c) {
  a.ball(x, y, z, r, c, r * 0.88, r, 13)
  for (let i = 0; i < 8; i++)
    a.ball(x + r * 0.81 * cos(i * 0.785), y - r * 0.32, z + r * 0.81 * sin(i * 0.785), r * 0.26, c)
}
export function candy(a, x, z, s) {
  a.post(x, 0, z, 0.081 * s, 2.45 * s, snow)
  a.ball(x, 2.47 * s, z, 0.79 * s, 0xff245b, 0.79 * s, 0.2 * s, 18)
  const pts = []
  for (let k = 0; k < 60; k++) {
    const r = 0.0116 * k
    pts.push([
      x + r * s * cos(k * 0.24),
      s * (2.47 + r * sin(k * 0.24)),
      z + s * 0.17 * Math.sqrt(1 - r * r),
      0.073 * s,
    ])
  }
  a.sweep(pts, 7, snow)
}
export function crystal(a, x, z, s) {
  for (const d of [0, -1, 1]) {
    const h = s * (d ? 1.8 : 3.2)
    a.sweep(
      [
        [x, 0, z, 0.43 * s],
        [x + d * s * 0.69, h * 0.72, z, 0.38 * s],
        [x + d * s, h, z, 0.01],
      ],
      5,
      d ? 0x8369ff : 0x00e9f7,
    )
  }
}
// Textures use the same heavy display face as the interface.
export function decal(parent, w, h, x, y, z, draw, rx = 0) {
  const cvs = document.createElement('canvas')
  cvs.width = 640
  cvs.height = Math.round((640 * h) / w)
  const ctx = cvs.getContext('2d')
  const map = new T.CanvasTexture(cvs)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  )
  m.position.set(x, y, z)
  m.rotation.x = rx
  parent.add(m)
  function render() {
    ctx.clearRect(0, 0, cvs.width, cvs.height)
    ctx.save()
    draw(ctx, cvs.width, cvs.height)
    ctx.restore()
    map.needsUpdate = true
  }
  render()
  document.fonts.ready.then(render)
  return m
}
export function sign(parent, text, color, w, x, y, z, size = 0.9, tilt = -0.27) {
  return decal(
    parent,
    w,
    size,
    x,
    y,
    z,
    (c, W, H) => {
      c.fillStyle = '#232245'
      c.beginPath()
      c.roundRect(0, 0, W, H, H * 0.31)
      c.fill()
      c.fillStyle = color
      c.beginPath()
      c.roundRect(9, 7, W - 18, H - 20, H * 0.27)
      c.fill()
      c.strokeStyle = '#ffffff73'
      c.lineWidth = 4
      c.stroke()
      c.font = '900 ' + Math.min(H * 0.67, W / (text.length * 0.8)) + 'px Montserrat, sans-serif'
      c.lineJoin = 'round'
      c.textBaseline = 'middle'
      c.textAlign = 'center'
      c.strokeStyle = '#241836'
      c.lineWidth = H * 0.067
      c.strokeText(text, W / 2, H * 0.516, W * 0.9)
      c.fillStyle = 'white'
      c.fillText(text, W / 2, H * 0.5, W * 0.9)
    },
    tilt,
  )
}
export function shovel(i, w) {
  const a = new Art(),
    blade = [0x7795ba, 0xef254e, 0x782fff][i],
    edge = [0xdeefff, snow, 0x39fcff][i],
    handle = [0x9e5127, red, navy][i]
  a.line([-0.58, 1.16, 0.54], [0.58, 1.16, 0.54], 0.086, handle)
  for (const d of [-1, 1]) {
    a.line([0.48 * d, 1.16, 0.54], [0.48 * d, 1.06, 0.63], 0.068, handle)
    a.line([0.48 * d, 1.06, 0.63], [d * 0.34, 0.29, 1.23], 0.065, handle)
    a.line([0.39 * d, 0.54, 0.99], [d * 0.34, 0.29, 1.23], 0.081, edge)
    a.box(d * (w / 2 - 0.068), 0.333, 1.515, 0.136, 0.419, 0.778, blade, 0.065, 0.363)
    a.box(d * (w / 2 - 0.068), 0.522, 1.592, 0.148, 0.082, 0.751, edge, 0.036, 0.363)
    a.line([0.52 * d, 1.16, 0.54], [0.307 * d, 1.16, 0.54], 0.091, navy, 10)
    a.ball(0.562 * d, 1.16, 0.54, 0.092, edge)
  }
  // A curved stamped bucket with a rolled top, fluted back and wear strip.
  const profile = [
    [1.217, 0.633],
    [1.19, 0.518],
    [1.198, 0.385],
    [1.234, 0.254],
    [1.312, 0.153],
    [1.455, 0.086],
    [1.582, 0.071],
    [1.884, 0.072],
  ]
  a.sweep(
    profile.map(([z, y]) => [0, y, z, w * 0.5, 0.065]),
    24,
    blade,
    [1, 0, 0],
    0.19,
  )
  a.box(0, 0.645, 1.218, w + 0.013, 0.094, 0.156, edge, 0.045)
  a.box(0, 0.105, 1.916, w + 0.042, 0.127, 0.161, edge, 0.052)
  for (let j = -2; j <= 2; j++) {
    const x = w * j * 0.152
    a.sweep(
      profile.slice(1, -1).map(([z, y], k) => [x, y + 0.019 * k, z - 0.054 + 0.014 * k, 0.039, 0.032]),
      8,
      i ? edge : 0x547299,
    )
    a.ball(x, 0.515, 1.267, 0.04, i ? gold : navy)
    a.ball(x, 0.178, 1.691, 0.035, i ? gold : 0x6689a2, 0.014, 0.035)
  }
  if (i === 0) {
    for (const [x, z, r] of [
      [-0.57, 1.67, 0.061],
      [-0.505, 1.645, 0.028],
      [0.304, 1.774, 0.042],
      [0.359, 1.743, 0.02],
    ])
      a.ball(x, 0.142, z, r, 0xb96b40, 0.013, 0.038)
  }
  if (i === 1)
    for (let d of [-1, 1])
      for (let k = 0; k < 4; k++)
        a.box((k + 0.5) * d * 0.25, 0.167, 1.71, 0.1, 0.026, 0.32, snow, 0.008, 0, 0.41)
  if (i === 2)
    for (const d of [-1, 1]) {
      for (let k = 0; k < 3; k++)
        a.sweep(
          [
            [d * (1.34 - 0.16 * k), 0.34, 1.23, 0.16],
            [d * (1.95 - 0.24 * k), 0.96 - 0.19 * k, 1.11, 0.016],
          ],
          5,
          k % 2 ? gold : edge,
        )
      a.ball(d * 1.4, 0.58, 1.22, 0.125, gold)
    }
  return a.mesh(enamel)
}
export function roll(b) {
  const g = new T.Group(),
    a = new Art()
  a.sweep(
    [
      [-1, 0, 0, 0.84],
      [-0.96, 0, 0, 0.97],
      [-0.88, 0, 0, 1],
      [0.88, 0, 0, 1],
      [0.96, 0, 0, 0.97],
      [1, 0, 0, 0.84],
    ],
    32,
    b.color,
    [0, 1, 0],
  )
  for (const d of [-1, 1]) {
    const pts = []
    for (let i = 0; i < 78; i++) {
      const t = i * 0.2,
        r = 0.045 + t * 0.058
      pts.push([d * (1.01 - 0.074 * r ** 14), r * cos(t), r * sin(t), 0.057])
    }
    a.sweep(pts, 7, b.stripe)
  }
  for (let k = 0; k < 65; k++) {
    const u = rand() * TAU
    a.ball(rand() * 1.81 - 0.905, cos(u), sin(u), 0.046, sweets[k % 5], 0.039, 0.056, 6)
  }
  a.attach(g, 0, 0, 0, 0, matte)
  return g
}
