import * as T from 'three'
import {
  Art,
  fir,
  cane,
  snowman,
  cone,
  candy,
  crystal,
  present,
  festoon,
  sign,
  decal,
  emblem,
  dollop,
  gold,
  snow,
  navy,
  red,
  sweets,
} from './art.js'
import { rand, tint, matte, enamel, disk, sin, cos, TAU } from './mesh.js'
import { stalls, sites, half, end, zones, zoneAt, scoop, tools, canEnter } from './game.js'

function fadeMaterial() {
  const mat = enamel.clone()
  mat.onBeforeCompile = enamel.onBeforeCompile
  mat.customProgramCacheKey = enamel.customProgramCacheKey
  return mat
}
function booth(scene, type, c, accent, dark, label, ink) {
  const { x, z, angle: yaw } = stalls[type]
  const group = new T.Group(),
    a = new Art()
  group.position.set(x, 0, z)
  group.rotation.y = yaw
  scene.add(group)
  const selling = type === 'sell'
  a.box(0, 0.21, 0, 3.65, 0.42, 2.15, dark, 0.11)
  for (let i = 0; i < 6; i++) a.box(0, 0.51 + i * 0.33, -0.78, 3.23, 0.315, 0.22, i % 2 ? 0xaf654e : 0xb86d51)
  for (const d of [-1, 1]) {
    for (const f of [-1, 1]) a.post(d * 1.52, 0.14, 0.78 * f, 0.151, 2.58, dark)
    a.post(d * 1.52, 0.27, 0.78, 0.17, 1.84, c)
    for (let i = 0; i < 5; i++) a.post(d * 1.52, 0.64 + i * 0.36, 0.78, 0.174, 0.17, snow)
    a.box(d * 1.35, 0.74, 0.1, 0.4, 1, 1.4, c)
  }
  a.box(0, 0.74, 0.7, 3.1, 0.96, 0.46, c)
  a.box(0, 1.19, 0.72, 3.56, 0.2, 0.74, gold)
  a.box(0, 1.285, 0.93, 3.54, 0.1, 0.38, snow)
  a.box(0, 0.76, 0.987, 2.7, 0.53, 0.08, dark)
  for (let j = -1; j <= 1; j++) emblem(a, j * 0.62, 0.765, 1.055, j ? 0.19 : 0.258, gold)
  a.box(0, 2.535, 0, 3.86, 0.23, 2.17, dark, 0.1)
  a.box(0, 2.55, 1.33, 3.93, 0.13, 0.24, gold, 0.055)
  for (let k = -4; k <= 4; k++) {
    const color = k % 2 ? accent : c
    a.box(k * 0.43, 2.79, 0.48, 0.435, 0.23, 2.31, color, 0.05, 0.305)
    a.ball(k * 0.43, 2.39, 1.54, 0.218, color, 0.21, 0.139)
    a.ball(k * 0.435, 3.08 + rand() * 0.045, 0.07, 0.307, snow, 0.116, 0.235)
  }
  a.box(0, 3, -0.51, 3.96, 0.34, 2.01, snow, 0.16, 0.146)
  a.box(0, 3.56, -0.13, 3.55, 1.04, 0.35, dark, 0.15)
  a.box(0, 4.12, -0.13, 3.69, 0.19, 0.53, snow, 0.094)
  for (const side of [-1, 1]) {
    a.box(side * 1.48, 0.77, 0.974, 0.086, 0.84, 0.086, gold)
    a.post(side * 1.55, 2.01, 1.29, 0.118, 0.24, 0xffe587)
    a.post(side * 1.55, 2.24, 1.29, 0.15, 0.09, dark)
    a.post(side * 1.55, 1.98, 1.29, 0.14, 0.065, dark)
    a.box(side * 1.59, 1.15, 0, 0.16, 0.125, 1.63, accent)
  }
  if (selling) {
    for (let k = -2; k <= 2; k++)
      dollop(a, k * 0.464, 1.46, 0.77, 0.237, [0xf7d184, 0xff5788, 0x42ffcb, 0x915133, 0xfff5df][k + 2])
    for (const d of [-1, 1]) a.box(d * 1.18, 3.16, 0.36, 0.34, 0.32, 0.33, gold)
  } else if (type === 'shop') {
    for (let k = -1; k <= 1; k++) {
      const x = k * 0.79
      a.line([x - 0.14, 1.33, 0.46], [x + 0.13, 2.18, 0.43], 0.05, 0x69382a)
      a.box(x + 0.13, 2.13, 0.43, 0.38, 0.14, 0.14, gold, 0.04, 0, 0, -0.25)
      a.box(x - 0.14, 1.58, 0.67, 0.596, 0.53, 0.18, [0x7693ae, red, 0x9f42ff][k + 1], 0.08, 0, 0, -0.21)
      a.box(x - 0.18, 1.36, 0.69, 0.614, 0.11, 0.22, snow, 0.05, 0, 0, -0.21)
    }
  } else {
    // The running belt extends out from the stall.
    for (const d of [-1, 1]) {
      a.line([0.94 * d, 1.67, 1.18], [0.94 * d, 0.17, 1.96], 0.08, navy)
      a.line([0.94 * d, 1.39, 1.35], [0.94 * d, 1.17, 2.02], 0.092, gold)
      a.ball(0.94 * d, 1.17, 2.02, 0.1, navy)
    }
    a.box(0, 1.61, 1.14, 2.09, 0.57, 0.19, navy, 0.086, -0.36)
    a.box(0, 1.61, 1.26, 1.71, 0.37, 0.08, 0x4afafa, 0.04, -0.36)
    for (let j = 0; j < 6; j++)
      a.box(-0.6 + j * 0.242, 1.55 + j * 0.018, 1.32, 0.154, 0.066 + j * 0.035, 0.065, 0x0280b1, 0.018)
  }
  a.attach(group, 0, 0, 0, 0, fadeMaterial())
  group.userData.occluder = { x, z }
  if (selling) group.scale.setScalar(0.94)
  sign(group, label, ink, 3.46, 0, 3.6, 0.24, 0.966)
}

function pad(scene, type, color) {
  const { x, z, w, d } = sites[type],
    a = new Art()
  a.box(0, 0.022, 0, w + 0.17, 0.066, d + 0.17, snow, 0.031).box(0, 0.063, 0, w, 0.068, d, color, 0.032)
  if (type === 'speed') {
    a.box(0, 0.097, 0, 1.99, 0.095, d, navy)
    for (let j = 0; j < 11; j++) a.box(0, 0.151, -1.02 + j * 0.2, 1.82, 0.013, 0.158, 0x515775, 0.005)
  }
  const group = new T.Group()
  group.position.set(x, 0, z)
  group.rotation.y = sites[type].angle
  scene.add(group)
  a.attach(group)
  decal(
    group,
    w,
    d,
    0,
    0.167,
    0,
    (c, W, H) => {
      c.strokeStyle = 'white'
      c.lineJoin = 'round'
      c.lineWidth = 9
      c.setLineDash([36, 19])
      c.beginPath()
      c.roundRect(13, 13, W - 26, H - 26, 36)
      c.stroke()
      c.setLineDash([])
      c.fillStyle = '#fff'
      if (type === 'sell') {
        c.font = '900 145px Montserrat, sans-serif'
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.strokeStyle = '#06885b'
        c.strokeText('SELL', W / 2, H * 0.525)
        c.fillText('SELL', W / 2, H * 0.51)
      } else {
        for (let k = 0; k < 2; k++) {
          c.beginPath()
          c.lineWidth = 32
          c.lineCap = 'round'
          c.moveTo(W / 2 - 92, H * 0.483 + k * 91)
          c.lineTo(W / 2, H * 0.336 + k * 91)
          c.lineTo(W / 2 + 92, H * 0.483 + k * 91)
          c.stroke()
        }
      }
    },
    -Math.PI / 2,
  )
}

function plaza(scene) {
  const a = new Art()
  a.box(0, -0.42, 0, 55, 0.65, 42, 0xb6d9f4, 0)
  for (let j = -7; j <= 6; j++)
    for (let k = -11; k <= 11; k++) {
      const x = k * 1.367 + (j % 2) * 0.6835,
        z = j * 1.23 + 1.228
      a.box(
        x,
        -0.109,
        z,
        1.365,
        0.217,
        1.228,
        tint(Math.abs(x) < 3.46 ? 0xddf3ff : 0xcceaff, 0.935 + 0.062 * rand()),
        0.066,
      )
    }
  a.attach(scene, 0, 0, 0, 0, matte)
  booth(scene, 'shop', 0x4256f5, 0x54d9ff, 0x26316e, 'SHOVELS', '#3771ec')
  booth(scene, 'speed', 0xf22e44, 0xff9842, 0x902437, 'TRAIN', '#ec3d33')
  booth(scene, 'sell', 0x04aa82, 0x74f4bd, 0x104e63, 'SELL', '#00ac72')
  pad(scene, 'shop', 0x378cf8)
  pad(scene, 'speed', 0xff6d3e)
  pad(scene, 'sell', 0x19df89)
  const b = new Art()
  for (const d of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      const z = j * 2.06 - 7.92
      b.box(d * 14.05, 0.87, z, 2.37, 2.05, 2.1, 0x87c6ee, 0.14)
      b.ball(d * 14, 1.89, z, 1.38, snow, 0.38, 1.56)
      if (j % 3 === 1) fir(b, d * 14.5, z, 1.02 + rand() * 0.35)
    }
    for (let k = 0; k < 6; k++) {
      const x = d * (5.38 + k * 1.68)
      b.box(x, 0.8, -8.91, 1.76, 1.99, 1.74, 0x8ac8f0, 0.13)
      b.ball(x, 1.79, -8.88, 1.17, snow, 0.34, 1.02)
    }
    fir(b, d * 11.4, -7.55, 1.32, true)
    fir(b, d * 6.12, -8.91, 1.12)
    cane(b, d * 11.8, -4.95, 0.97, -d)
    for (let j = 0; j < 10; j++) {
      const x = d * (j + 0.48) * 1.46
      b.ball(x, 0.35, 8.74 + rand() * 0.23, 1.24, snow, 0.59, 1.02)
      b.box(x, 0.14, 9.06, 1.49, 0.98, 1.49, 0x79b7ee)
    }
  }
  const corner = new Art()
  corner.ball(-8.54, 0.05, 4.41, 2.62, snow, 0.32, 1.55)
  fir(corner, -9.46, 4.12, 1.15, true)
  snowman(corner, -6.72, 4.1)
  present(corner, -8.39, 4.99, 0.94, red, gold)
  present(corner, -7.51, 5.29, 0.68, 0x486fea, gold)
  const tree = corner.attach(scene, 0, 0, 0, 0, fadeMaterial())
  tree.userData.occluder = { x: -8.63, z: 4.28 }
  fir(b, 12.78, 5.93, 1.26, true)
  for (let k = 0; k < 150; k++) {
    const x = rand() * 25 - 12.5,
      z = rand() * 15 - 7.71,
      r = 0.016 + 0.045 * rand()
    b.ball(x, 0.012, z, r, rand() > 0.43 ? 0xffffff : 0xb5d9f9, 0.012, r, 6)
  }
  b.attach(scene)
  for (const { x, z } of [...Object.values(stalls), { x: -8.26, z: 4.25 }]) {
    disk(scene, x, 0.013, z, 3.55, 2.42, 0.39, 0x344586)
  }
  // Inlaid snowflakes in the ice paving
  for (const [x, z, r] of [
    [-3.92, 3.14, 1.89],
    [3.64, -2.34, 1.44],
    [0.78, 5.89, 1.14],
    [-3.95, -4.64, 1.09],
    [1.81, 1.01, 0.61],
  ]) {
    decal(
      scene,
      r,
      r,
      x,
      0.01,
      z,
      (c, w, h) => {
        c.translate(w / 2, h / 2)
        c.strokeStyle = '#ffffffb0'
        c.lineCap = 'round'
        c.lineWidth = 35
        for (let i = 0; i < 6; i++) {
          c.rotate(Math.PI / 3)
          c.beginPath()
          c.moveTo(0, 0)
          c.lineTo(0, 264)
          c.moveTo(-79, 213)
          c.lineTo(0, 142)
          c.lineTo(79, 213)
          c.stroke()
        }
      },
      -Math.PI / 2,
    )
  }
}
function sides(scene, i) {
  const start = zones[i].start,
    stop = zones[i + 1]?.start ?? end + 7
  for (let f = start; f < stop; f += 9) {
    const a = new Art()
    for (const d of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        if (f + j * 1.8 >= stop) break
        const z = -f - j * 1.8 - 0.9,
          h = 2.93 + rand() * 2.7
        a.box(
          d * (8.13 + rand() * 0.43),
          h * 0.5 - 1,
          z,
          3.2,
          h + 1.6,
          2.35,
          [0x62b5f3, 0xb17dd6, 0x5360be][i],
          0.24,
        )
        a.ball(d * 8, h - 0.22, z, 1.89, snow, 0.61, 1.54)
        a.box(d * 5.71, 0.05, z, 2.48, 0.88, 2.12, [0x86cbff, 0xff85bf, 0x25c3d1][i], 0.16)
        a.ball(d * 5.64, 0.47, z, 1.164, snow, 0.34, 1.27)
        if (j % 2 === 0) {
          const s = 0.81 + rand() * 0.49
          const prop = [
            [fir, cone, cane],
            [candy, cone, fir],
            [crystal, fir, cone],
          ][i][(j / 2 + (d > 0 ? 1 : 0) + Math.floor(f / 9)) % 3]
          const opt = prop === cane ? -d : prop === cone ? zones[i].color : rand() > 0.47
          prop(a, d * 5.84, z, s, opt)
        } else {
          for (let l = 0; l < 3; l++)
            a.ball(d * (4.92 + rand() * 0.68), 0.61, z + l * 0.28, 0.28 + rand() * 0.19, zones[i].color)
        }
        if (j % 2) fir(a, d * 8.91, z, 1.79)
      }
    }
    const mesh = a.attach(scene)
    mesh.userData.section = -f - 4.5
  }
}
function gate(scene, b, i) {
  const z = -b.start,
    a = new Art()
  for (const d of [-1, 1]) {
    const x = d * 4.56
    a.post(x, 0, z, 0.4, 0.57, navy)
    for (let k = 0; k < 10; k++) a.post(x, 0.51 + k * 0.352, z, 0.235, 0.353, k % 2 ? snow : red)
    a.post(x, 3.93, z, 0.318, 0.18, gold)
    a.ball(x, 4.29, z, 0.31, gold)
    emblem(a, x, 4.63, z, 0.43)
    a.ball(x, 0.14, z, 0.72, snow, 0.3, 0.63)
  }
  const lights = new Art()
  festoon(lights, -4.57, 4.57, 4.14, z, 0.83, 21)
  const cord = lights.attach(scene)
  cord.material = enamel.clone()
  cord.material.transparent = true
  cord.userData.gate = z
  a.attach(scene)
  if (!i) return
  const bar = new Art()
  for (let k = -11; k <= 11; k++) bar.box(k * 0.39, 1, 0, 0.39, 0.24, 0.2, k % 2 ? snow : red, 0.02)
  const mesh = bar.attach(scene, 0, 0, z)
  sign(mesh, b.strength + ' STR + ' + tools[i].name, '#623ab5', 4.91, 0, 1.21, 0.195, 0.71)
  return mesh
}
function trackMap(i) {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = '#fff'
  g.fillRect(0, 0, 512, 512)
  for (let k = 0; k < 12; k++) {
    const y = (k * 512) / 12
    const grad = g.createLinearGradient(0, y, 0, y + 43)
    grad.addColorStop(0, i ? '#e8d4dc' : '#b4d8f4')
    grad.addColorStop(0.19, '#fff')
    grad.addColorStop(0.8, i ? '#fffaf4' : '#f6fdff')
    grad.addColorStop(1, i ? '#eddce9' : '#c6eaff')
    g.fillStyle = grad
    g.fillRect(0, y, 512, 43)
  }
  for (let k = 0; k < 170; k++) {
    const x = rand() * 512,
      y = rand() * 512
    g.save()
    g.translate(x, y)
    g.rotate(rand() * TAU)
    g.fillStyle = ['#eb3665', '#ffffff', '#6aaaea', '#ac542b', '#ff8541', '#46dfcd'][Math.floor(rand() * 6)]
    if (!i) g.fillStyle = ['#2ba9ed', '#ffffff', '#62cfed', '#ff74a2', '#7072ff'][k % 5]
    if (i === 2 && k % 2 === 0) g.fillStyle = '#5e3247'
    g.beginPath()
    g.roundRect(-2, -4, 4.22, 9 + rand() * 5, 2)
    g.fill()
    g.restore()
  }
  const map = new T.CanvasTexture(c)
  map.wrapT = map.wrapS = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
export function course(scene) {
  const cells = []
  const cols = 36,
    start = zones[0].start
  for (let i = 0; i < zones.length; i++) {
    const b = zones[i],
      stop = zones[i + 1]?.start ?? end + 7,
      rows = (stop - b.start) * 4
    const g = new T.PlaneGeometry(half * 2, rows / 4, cols, rows).rotateX(-Math.PI / 2)
    const map = trackMap(i)
    map.repeat.set(1, rows / 36)
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ map, color: b.color }))
    m.position.z = -(b.start + stop) / 2
    m.receiveShadow = true
    scene.add(m)
    const pos = g.attributes.position,
      uv = g.attributes.uv
    for (let row = 0; row <= rows; row++) {
      const y = (stop - start) * 4 - row
      for (let j = 0; j <= cols; j++) {
        const k = row * (cols + 1) + j
        const cell = {
          pos,
          k,
          g,
          i,
          until: 0,
          h: 0.234 + 0.015 * sin(y * 2.094) + 0.019 * sin(j * 0.77 + y * 0.17) + rand() * 0.016,
        }
        pos.setY(k, cell.h)
        uv.setX(k, uv.getX(k) + sin(row * 0.2) * 0.012)
        uv.setY(k, uv.getY(k) + (0.48 / rows) * sin(j * 0.41 + row * 0.095))
        cells[y * (cols + 1) + j] = cell
      }
    }
    g.computeVertexNormals()
    const floor = new T.Mesh(
      new T.PlaneGeometry(9.2, rows / 4 + 0.13).rotateX(-Math.PI / 2),
      new T.MeshLambertMaterial({ color: [0x94d2fa, 0xfcdbea, 0xbcfff2][i] }),
    )
    floor.receiveShadow = true
    floor.position.set(0, -0.018, m.position.z)
    scene.add(floor)
  }
  const active = new Set(),
    dirty = new Set()
  function set(c, h) {
    c.pos.setY(c.k, h)
    dirty.add(c.g)
  }
  // Sample the swept blade in quarter-metre cells. Four harvested cells make a scoop.
  let crumbs = 0,
    lastZone = -1
  function cut(p, x, z, yaw, t) {
    const i = zoneAt(z)
    if (i < 0) return 0
    if (i !== lastZone) {
      lastZone = i
      crumbs = 0
    }
    let n = 0
    const width = tools[p.tool].width
    const dx = cos(yaw),
      dz = -sin(yaw)
    for (let a = -width / 2; a <= width / 2; a += 0.15)
      for (let d = 0.24; d <= 1.47; d += 0.18) {
        const col = Math.round((x + a * dx - d * dz + half) * 4),
          row = Math.round((-z - a * dz - d * dx - start) * 4)
        if (col < 0 || col > cols || row < 0) continue
        const c = cells[row * (cols + 1) + col]
        if (!c || c.i !== i || c.until) continue
        c.until = t + 18
        active.add(c)
        set(c, -0.036)
        crumbs++
        if (crumbs >= 4) {
          n += scoop(p, i, 1)
          crumbs = 0
        }
      }
    return n
  }
  function update(t, reset = false) {
    if (reset) crumbs = 0
    for (const c of active)
      if (reset || t >= c.until) {
        c.until = 0
        set(c, c.h)
        active.delete(c)
      }
    for (const g of dirty) {
      g.attributes.position.needsUpdate = true
      g.computeVertexNormals()
    }
    dirty.clear()
  }
  return { cut, update }
}
function flakes(scene) {
  const p = new Float32Array(3 * 310)
  for (let i = 0; i < p.length; i += 3) {
    p[i] = rand() * 30 - 15
    p[i + 1] = rand() * 13
    p[i + 2] = rand() * 30 - 22
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(p, 3))
  const m = new T.Points(
    g,
    new T.PointsMaterial({
      color: 0xffffff,
      size: 0.088,
      transparent: true,
      opacity: 0.87,
      depthWrite: false,
    }),
  )
  m.frustumCulled = false
  scene.add(m)
  return function (dt, z, t) {
    for (let i = 0; i < p.length; i += 3) {
      p[i] += 0.23 * sin(t + i) * dt
      p[i + 1] -= dt * (0.63 + 0.13 * (i % 5))
      if (p[i + 1] < 0) p[i + 1] = 12
      p[i + 2] = z + ((((p[i + 2] - z + 22) % 30) + 30) % 30) - 22
    }
    g.attributes.position.needsUpdate = true
  }
}
export function world(scene) {
  plaza(scene)
  const guide = decal(
    scene,
    1.48,
    1.68,
    0,
    0.08,
    -4.13,
    (c, w, h) => {
      c.lineJoin = 'round'
      c.lineCap = 'round'
      for (let k = 0; k < 2; k++) {
        c.beginPath()
        c.moveTo(w * 0.19, h * (0.4 + 0.345 * k))
        c.lineTo(w * 0.5, h * (0.184 + 0.345 * k))
        c.lineTo(w * 0.81, h * (0.4 + 0.345 * k))
        for (const [color, width] of [
          ['#283966', 131],
          ['#ffffff', 104],
          ['#ffbc09', 76],
        ]) {
          c.strokeStyle = color
          c.lineWidth = width
          c.stroke()
        }
      }
    },
    -Math.PI / 2,
  )
  const gates = zones.map((b, i) => {
    sides(scene, i)
    return gate(scene, b, i)
  })
  const road = course(scene),
    weather = flakes(scene)
  const finish = new Art()
  // Leave room beyond the finish line for the widest, fully loaded blade.
  for (let i = -4; i <= 4; i++) {
    fir(finish, i * 2.23, -end - 9.2, 1.65 + rand() * 0.8, true)
    finish.ball(i * 1.36, 0.27, -end - 6.6, 1.51, snow, 0.93, 1.63)
    finish.box(i * 1.36, 0.25, -end - 6.8, 1.68, 1.23, 2, 0x86c5fa)
  }
  for (const d of [-1, 1]) {
    const x = d * 3.94
    crystal(finish, x, -end - 4.65, 1.32)
    finish.post(x, 0.08, -end - 3.9, 0.32, 3.69, navy)
    for (let j = 0; j < 9; j++) finish.post(x, j * 0.419 + 0.14, -end - 3.9, 0.33, 0.21, j % 2 ? snow : gold)
    emblem(finish, x, 4.25, -end - 3.9, 0.64)
    present(finish, x - d * 0.79, -end - 4, 0.96, red, gold)
    present(finish, x - d * 1.61, -end - 4.35, 0.76, 0x8e28e1, gold)
  }
  festoon(finish, -3.94, 3.94, 3.77, -end - 3.9, 0.86, 19)
  emblem(finish, 0, 3.32, -end - 3.72, 0.61)
  finish.attach(scene)
  const pickups = []
  const coin = new Art()
  coin.sweep(
    [
      [0, 0, -0.08, 0.298],
      [0, 0, -0.06, 0.345],
      [0, 0, 0.057, 0.345],
      [0, 0, 0.09, 0.307],
    ],
    20,
    gold,
  )
  coin.sweep(
    [
      [0, 0, 0.081, 0.28],
      [0, 0, 0.101, 0.269],
    ],
    20,
    0xf98000,
  )
  emblem(coin, 0, 0, 0.11, 0.222, 0xffec49)
  const model = coin.mesh(enamel)
  for (let d = 11; d < end - 2; d += 3.5) {
    const m = model.clone(),
      x = 2.72 * sin((d - 9) * 0.37)
    scene.add(m)
    const shadow = disk(scene, x, 0.29, -d, 0.51, 0.34, 0.41, 0x9f5239)
    pickups.push({ mesh: m, x, z: -d, shadow, phase: d, state: 'free', until: 0 })
  }
  const crown = new Art()
  emblem(crown, 0, 0, 0, 1.23)
  pickups.push({
    mesh: crown.attach(scene, 0, 1, -end + 1.3),
    x: 0,
    z: -end + 1.3,
    phase: 1,
    state: 'free',
    summit: true,
    until: 0,
  })
  const occluders = scene.children.filter((m) => m.userData.occluder)
  const sections = scene.children.filter((m) => m.userData.section !== undefined)
  const cords = scene.children.filter((m) => m.userData.gate !== undefined)
  function update(p, pos, t, dt, collect) {
    for (const m of occluders) {
      const { x, z } = m.userData.occluder
      const obstructed = Math.abs(pos.x - x) < 2.32 && z - pos.z > 0.45 && z - pos.z < 5.7
      if (obstructed === m.userData.faded) continue
      m.userData.faded = obstructed
      m.traverse((part) => {
        if (!part.isMesh) return
        part.material.transparent = obstructed || !!part.material.map
        part.material.opacity = obstructed ? 0.22 : 1
        part.material.needsUpdate = true
      })
    }
    for (const m of sections) m.visible = pos.z - m.userData.section < 23 && pos.z - m.userData.section > -14
    for (const m of cords) {
      m.material.opacity = T.MathUtils.smoothstep(pos.z - m.userData.gate, -1.1, 0.9)
      m.visible = m.material.opacity > 0
    }
    guide.visible = pos.z > -2.8 && !p.roll.some(Boolean)
    guide.position.z = -5.05 + 0.105 * sin(4 * t)
    weather(dt, pos.z, t)
    road.update(t)
    gates.forEach((g, i) => {
      if (g) g.visible = !canEnter(p, i)
    })
    for (const c of pickups) {
      const d = Math.hypot(pos.x - c.x, pos.z - c.z)
      if (c.until && t > c.until && d > 3) c.until = 0
      if (!c.until && d < 1.14) {
        c.until = t + (c.summit ? 75 : 19)
        collect(c)
      }
      c.state = c.until ? 'cooldown' : 'free'
      c.mesh.visible = !c.until && Math.abs(c.z - pos.z) < 20
      if (c.shadow) c.shadow.visible = c.mesh.visible
      c.mesh.position.set(c.x, (c.summit ? 1.83 : 1.04) + 0.133 * sin(3 * t + c.phase), c.z)
      c.mesh.rotation.set(-0.35, 0.79 * sin(2 * t + c.phase), 0.12 * sin(t + c.phase))
    }
  }
  return { road, update, pickups }
}
