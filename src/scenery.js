import { Sculpt, plants, matte, rand, TAU, sin, cos, disk, tint } from './mesh.js'
import { pond, lawn } from './ground.js'

export const trees = [
  [-5.36, -0.62, 1.11],
  [-3.86, -6.47, 0.88],
  [5.07, -6.78, 1.02],
  [-6.9, 5.45, 1.09],
  [7.76, 5.93, 1.18],
  [0.44, 7.85, 0.92],
  [-9.41, -5, 1.23],
  [11.4, -1.53, 1],
  [0.44, -11.3, 0.92],
  [-11.78, 1.08, 0.89],
  [9.76, -8.54, 0.85],
  [-5.29, 11.4, 0.98],
  [6.85, 11.72, 0.98],
]
export function decorate(scene) {
  const shrub = new Sculpt(),
    stones = new Sculpt(),
    grove = [],
    cells = new Map()
  const cell = (x, z) => {
    const key = Math.floor(x / 5) + ',' + Math.floor(z / 5)
    if (!cells.has(key)) cells.set(key, new Sculpt())
    return cells.get(key)
  }
  function leaves(g, x, y, z, size, n = 7) {
    for (let i = 0; i < n; i++) {
      const a = (TAU * (i + rand() * 0.4)) / n
      g.leaf(
        x,
        y,
        z,
        a,
        (0.35 + rand() * 0.72) * size,
        (0.26 + rand() * 0.74) * size,
        0.2 * size,
        [0x2da440, 0x8fdb20, 0x57c734, 0xb6e92f][i % 4],
      )
    }
  }
  function bloom(g, x, y, z, s, c) {
    for (let i = 0; i < 6; i++) g.leaf(x, y, z, (i * TAU) / 6 + 0.3, s, 0.38 * s, 0.319 * s, c)
    g.organic(x, y + s * 0.28, z, s * 0.39, s * 0.32, s * 0.39, 0xffae0a, 7, 4, 0.04)
  }
  function tree(x, z, s, index) {
    const shrub = new Sculpt(),
      wood = shrub
    const bark = 0xbb613c
    disk(scene, x, 0.007, z, 1.96 * s, 1.41 * s, 0.37)
    disk(scene, x, 0.01, z, 0.79 * s, 0.62 * s, 0.51)
    const branch = (p) =>
      wood.sweep(
        p.map(([u, h, v, r]) => [x + u * s, h * s, z + v * s, r * s]),
        9,
        bark,
      )
    branch([
      [0, -0.06, 0, 0.48],
      [0, 0.16, 0, 0.34],
      [-0.05, 0.53, 0, 0.26],
      [0, 0.95, -0.04, 0.208],
      [0.135, 1.93, 0, 0.15],
    ])
    for (let i = 0; i < 4; i++) {
      const a = i * 1.57 + 0.3
      branch([
        [0.63 * cos(a), -0.06, 0.63 * sin(a), 0.088],
        [0.34 * cos(a), 0.099, 0.34 * sin(a), 0.159],
        [0, 0.42, 0, 0.193],
      ])
      branch([
        [0, 0.82 + i * 0.09, 0, 0.171],
        [0.42 * cos(a), 1.24 + i * 0.09, 0.42 * sin(a), 0.115],
        [0.77 * cos(a), 1.85, 0.77 * sin(a), 0.087],
      ])
      leaves(shrub, x + cos(a) * 0.7 * s, 0, z + sin(a) * 0.7 * s, 0.55 * s)
    }
    const warm = index % 4 === 1
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 5 + 0.12,
        h = i === 5 ? 2.57 : 1.99 + 0.18 * sin(a * 2),
        r = i === 5 ? 1.11 : 0.76 + rand() * 0.26,
        u = i === 5 ? 0 : cos(a) * 0.72,
        v = i === 5 ? 0 : sin(a) * 0.72
      const c = warm
        ? [0xff9134, 0xff7228, 0xffab22, 0xff7536, 0xf89b23, 0xffbd32][i]
        : [0x76d01a, 0x4abb2a, 0x3daf32, 0x79ca23, 0x2ab355, 0x9de11c][i]
      shrub.organic(x + s * u, h * s, z + s * v, s * r, s * r * 0.91, s * r, c, 11, 7, 0.125, 0.105 * s)
      for (let k = 0; k < 6; k++) {
        const b = rand() * TAU,
          f = 0.23 + rand() * 1.05
        const X = x + s * (u + cos(b) * cos(f) * r),
          Y = s * (h + sin(f) * r * 0.86),
          Z = z + s * (v + sin(b) * cos(f) * r)
        shrub.leaf(X, Y, Z, b, 0.21 * s, 0.17 * s, 0.114 * s, tint(c, 1.53))
        if (k % 4 === 0)
          shrub.organic(X, Y, Z, 0.13 * s, 0.145 * s, 0.13 * s, warm ? 0xff4234 : 0xff4c36, 7, 5, 0.036)
      }
    }
    const mesh = shrub.mesh(plants)
    mesh.geometry.translate(-x, 0, -z)
    mesh.position.set(x, 0, z)
    scene.add(mesh)
    grove.push(mesh)
  }
  trees.forEach(([x, z, s], i) => tree(x, z, s, i))
  for (let i = 0; i < 820; i++) {
    const x = rand() * 28 - 14,
      z = rand() * 26 - 13,
      r = pond(x, z)
    if (lawn(x, z) < 0.09 || r < 1.11) continue
    const plantsLow = cell(x, z)
    const s = 0.124 + rand() ** 2 * 0.36
    leaves(plantsLow, x, 0, z, s, 4)
    if (i % 4 === 0)
      bloom(plantsLow, x, s * 0.52, z, 0.11 + rand() * 0.11, [0xfffbea, 0xff647c, 0xffdd25][(i / 4) % 3])
  }
  for (let i = 0; i < 32; i++) {
    const a = (i * TAU) / 32 + 0.028 * sin(i * 16)
    let r = 1
    for (let j = 0; j < 4; j++) r += 1.136 - pond(6.12 + 3.67 * r * cos(a), -0.12 + 4.38 * r * sin(a))
    const x = 6.12 + 3.67 * r * cos(a),
      z = -0.12 + 4.38 * r * sin(a)
    if (sin(a * 4 + 0.6) < 0.1) continue
    for (let k = 0; k < 3; k++) {
      const s = 0.164 + rand() * 0.234
      stones.organic(
        x + rand() * 0.51 - 0.26,
        0.04,
        z + rand() * 0.6 - 0.3,
        s,
        s * 0.74,
        s * 0.91,
        [0xc3a6ab, 0xf7d2aa, 0xa09bad][k],
        8,
        5,
        0.138,
      )
    }
    leaves(shrub, x, 0, z, 0.68)
    if (i % 2 === 0) bloom(shrub, x, 0.42, z, 0.219, 0xff6581)
  }
  for (const [x, z, r] of [
    [4.1, -2.04, 0.46],
    [4.87, -2.5, 0.3],
    [4.57, -1.28, 0.21],
    [6.34, 2.82, 0.47],
    [5.58, 2.66, 0.32],
    [7.81, -0.52, 0.43],
    [3.97, 1.79, 0.26],
  ]) {
    const phi = rand() * TAU
    stones.surface(3, 22, (j, a, i) => {
      const b = phi + a,
        d = r * (i === 0 ? 0.19 : 1) * (j === 0 ? 0.91 : 1)
      return [x + d * cos(b), 0.023 + j * 0.021, z + d * sin(b), j === 2 ? 0x7ae542 : 0x199851]
    })
    disk(scene, x, 0.012, z, r * 1.33, r * 1.33, 0.38)
    if (r > 0.4) {
      bloom(stones, x, 0.073, z, 0.295, 0xff8cae)
      for (let i = 0; i < 6; i++) stones.leaf(x, 0.079, z, (TAU * i) / 6, 0.147, 0.267, 0.079, 0xffbfd4)
    }
  }
  for (const [x, z] of [
    [-4.76, 3.87],
    [-5.44, 3.27],
    [-3.97, 4.29],
    [-4.35, 4.99],
    [-5.04, -3.31],
    [3.24, 5.26],
  ]) {
    stones.organic(x, 0.162, z, 0.41, 0.423, 0.464, 0x41af35, 9, 6, 0.147)
    for (let k = 0; k < 6; k++) {
      const a = (k * TAU) / 6
      leaves(shrub, x + 0.31 * cos(a), 0.14, z + 0.31 * sin(a), 0.52, 4)
      if (k % 2 === 0)
        bloom(shrub, x + 0.317 * cos(a), 0.52, z + 0.316 * sin(a), 0.17, k ? 0xffffe6 : 0xff5484)
    }
  }
  scene.add(shrub.mesh(plants), stones.mesh(matte))
  for (const g of cells.values()) scene.add(g.mesh(plants, false))
  return (x, z, dt) => {
    for (const m of grove) {
      const dx = m.position.x - x,
        dz = m.position.z - z
      const occluding = dz > -0.6 && dz < 3.7 && Math.abs(dx) < 1.8
      const scale = m.scale.y + ((occluding ? 0.218 : 1) - m.scale.y) * (1 - Math.exp(-10 * dt))
      m.scale.set(0.41 + 0.59 * scale, scale, 0.41 + 0.59 * scale)
      m.castShadow = Math.abs(dx) < 9.8 && Math.abs(dz) < 9.5
    }
  }
}
