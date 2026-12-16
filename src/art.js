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
  a.post(x, 0, z, 0.18 * s, 0.88 * s, 0x86413f)
  for (let j = 0; j < 3; j++) {
    const y = (0.52 + j * 0.83) * s,
      w = (1.1 - j * 0.19) * s,
      h = (1.55 - j * 0.1) * s
    for (let k = 0; k < 2; k++) {
      const off = k * 0.31 * s,
        c = k ? snow : [0x057371, 0x039780, 0x10b889][j]
      a.surface(6, 12, (i, t) => {
        const r = [0.42, 0.96, 1, 0.88, 0.23, 0.03][i] * w * (1 - 0.05 * k)
        const v = [0.05, 0, 0.07, 0.26, 0.81, 1][i]
        return [
          x + cos(t) * r,
          y + off + v * h + 0.068 * s * (1 - v) * cos(t * 6 + k),
          z + sin(t) * r,
          tint(c, 0.69 + v * 0.33 + (i > 2 ? 0.1 : 0)),
        ]
      })
    }
    if (lit) {
      for (let k = 0; k < 10; k++) {
        const t = (k * TAU) / 10 + j * 0.35
        a.ball(
          x + w * 0.95 * cos(t),
          y + s * (0.19 + 0.12 * cos(3 * t)),
          z + w * 0.95 * sin(t),
          s * 0.119,
          [red, gold, 0x0abaff, 0xff5299, gold][k % 5],
        )
      }
    }
  }
  if (lit) emblem(a, x, s * 3.78, z, s * 0.41)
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
  a.ball(x, 2.58, z, 0.46, snow, 0.09, 0.46)
}
export function cane(a, x, z, s, side) {
  for (let k = 0; k < 16; k++) {
    const pos = (j) => [
      x + side * 0.38 * s * (1 - cos(Math.max(0, j - 10) * 0.56)),
      (0.2 * Math.min(10, j) + 0.38 * sin(Math.max(0, j - 10) * 0.56)) * s,
      z,
    ]
    a.line(pos(k), pos(k + 1), 0.125 * s, k % 2 ? red : snow)
  }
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
export function cone(a, x, z, s, c) {
  a.post(x, 0, z, 0.16 * s, 1.78 * s, 0xd9893e, 0.68 * s)
  for (let i = 0; i < 6; i++)
    a.post(x, (0.34 + 0.25 * i) * s, z, (0.3 + 0.073 * i) * s, 0.06 * s, 0xffb557, (0.32 + 0.073 * i) * s)
  dollop(a, x, s * 2, z, s * 0.84, c)
  a.ball(x, 2.79 * s, z, 0.21 * s, red)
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
    blade = [0x8294ab, 0xef254e, 0x782fff][i],
    edge = [0xc5deed, snow, 0x39fcff][i],
    handle = [0x9e5127, red, navy][i]
  a.line([-0.58, 1.16, 0.54], [0.58, 1.16, 0.54], 0.086, handle)
  for (const d of [-1, 1]) {
    a.line([0.48 * d, 1.16, 0.54], [0.48 * d, 1.06, 0.63], 0.068, handle)
    a.line([0.48 * d, 1.06, 0.63], [d * 0.34, 0.29, 1.23], 0.065, handle)
    a.line([0.39 * d, 0.54, 0.99], [d * 0.34, 0.29, 1.23], 0.081, edge)
    a.box(d * (w / 2 - 0.06), 0.32, 1.51, 0.115, 0.46, 0.74, blade, 0.05, 0.27)
  }
  a.box(0, 0.325, 1.26, w, 0.63, 0.155, blade, 0.07, -0.27).box(0, 0.105, 1.57, w, 0.12, 0.72, blade)
  a.box(0, 0.115, 1.92, w + 0.04, 0.102, 0.14, edge, 0.044)
  for (let j = -2; j <= 2; j++) {
    a.box(w * j * 0.166, 0.349, 1.175, 0.066, 0.455, 0.075, i ? edge : 0x59667f, 0.03, -0.27)
    a.ball(w * j * 0.166, 0.24, 1.35, 0.042, i ? gold : navy)
  }
  if (i === 0) {
    for (let k = 0; k < 13; k++)
      a.ball(rand() * 1.35 - 0.675, 0.17, 1.5 + 0.31 * rand(), 0.019 + rand() * 0.052, 0xb36232, 0.009, 0.034)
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
