import * as T from 'three'
import { Sculpt, TAU, sin, cos, enamel, disk, paint, tint } from './mesh.js'

export const delivery = { x: -0.89, z: -4.18, r: 1.34 }
export const spawnPoints = [
  [1.42, -1.58, 0],
  [-2.14, 0.98, 1],
  [1.45, 2.84, 2],
  [-3.04, -2.18, 3],
  [-1.51, 4.52, 0],
  [2.54, -4.94, 1],
  [5.17, -0.61, 2],
  [-7.46, -2.69, 0],
  [7.4, 4.8, 3],
  [-7.93, 3.22, 2],
]
const styles = [
  [0xfc3157, 0xffd526],
  [0x06d5b6, 0xffd523],
  [0x9f52ff, 0xff8bcc],
  [0xffae0a, 0xf6325d],
]
function box([paper, ribbon]) {
  const b = new Sculpt()
  function block(w, h, base, c, depth = w) {
    b.profile(
      [
        [base, w - 0.049, depth - 0.049],
        [base + 0.009, w - 0.02, depth - 0.02],
        [base + 0.043, w, depth],
        [base + h - 0.043, w, depth],
        [base + h - 0.012, w - 0.013, depth - 0.013],
        [base + h, w - 0.052, depth - 0.052],
      ],
      16,
      c,
      0.22,
    )
  }
  block(0.378, 0.479, 0.005, tint(paper, 0.89))
  block(0.416, 0.197, 0.45, paper)
  for (const sign of [-1, 1]) {
    for (const swap of [true, false]) {
      const path = [
        [0.38, 0.01],
        [0.384, 0.14],
        [0.384, 0.438],
        [0.411, 0.448],
        [0.419, 0.47],
        [0.419, 0.618],
        [0.403, 0.645],
        [0.38, 0.652],
        [0.02, 0.652],
      ].map(([v, y]) => (swap ? [0, y, v * sign, 0.078, 0.007] : [v * sign, y, 0, 0.078, 0.007]))
      b.sweep(path, 5, ribbon, swap ? [1, 0, 0] : [0, 0, 1], 0.3)
    }
    const loop = [
      [0.016, 0.704],
      [0.103, 0.813],
      [0.211, 0.87],
      [0.293, 0.857],
      [0.332, 0.795],
      [0.307, 0.735],
      [0.211, 0.709],
      [0.046, 0.701],
    ]
    b.sweep(
      loop.map(([x, y]) => [sign * x, y, -0.058 * sign, 0.066, 0.022]),
      7,
      ribbon,
      [0, 0, 1],
      0.4,
    )
    b.sweep(
      [
        [0, 0.696, 0, 0.064, 0.019],
        [0.09 * sign, 0.721, 0.131, 0.068, 0.017],
        [0.17 * sign, 0.681, 0.239, 0.078, 0.016],
        [0.186 * sign, 0.672, 0.31, 0.073, 0.012],
      ],
      6,
      ribbon,
    )
  }
  b.organic(0, 0.735, 0, 0.111, 0.094, 0.115, ribbon, 10, 6, 0.018)
  return b.geometry()
}
export function packages(scene) {
  const models = styles.map(box)
  return spawnPoints.map(([x, z, id], i) => {
    const mesh = new T.Mesh(models[id], enamel)
    mesh.castShadow = mesh.receiveShadow = true
    const shadow = disk(scene, x, 0.012, z, 0.78, 0.68, 0.46)
    const aura = disk(scene, x, 0.014, z, 0.97, 0.97, 0.21, styles[id][0], true)
    scene.add(mesh)
    return { mesh, shadow, aura, x, z, id, phase: i * 2.4, state: 'free', timer: 0 }
  })
}
export function star(g, x, y, z, r, color, n = 5, inner = 0.54) {
  const sections = [
    [0.82, -0.11],
    [1, -0.036],
    [1, 0.026],
    [0.89, 0.1],
    [0.13, 0.22],
  ]
  return g.surface(5, n * 2, (j, a, i) => {
    const [k, h] = sections[j],
      d = (i % 2 ? inner : 1) * r * k
    return [x + d * sin(a), y + h * r, z - d * cos(a), tint(color, j === 2 ? 0.72 : 1.06)]
  })
}

export function pad(scene) {
  const { x, z } = delivery
  const slot = new T.Group()
  slot.position.set(x, 0, z)
  scene.add(slot)
  disk(slot, 0, 0.009, 0, 1.84, 1.84, 0.63)
  disk(slot, 0, 0.019, 0, 2.22, 2.22, 0.23, 0x43ffb2, true)
  const base = new Sculpt()
  base.profile(
    [
      [0, 1.24],
      [0.045, 1.29],
      [0.108, 1.27],
      [0.142, 1.21],
      [0.144, 1.13],
      [0.129, 1.08],
    ],
    64,
    0x165e66,
  )
  base.profile(
    [
      [0.128, 1.12],
      [0.16, 1.1],
      [0.162, 1.05],
    ],
    64,
    0x13ba8e,
  )
  const trim = new Sculpt()
  trim.surface(
    4,
    72,
    (j, a) => {
      const [r, y] = [
        [1.25, 0.096],
        [1.264, 0.138],
        [1.226, 0.174],
        [1.119, 0.174],
      ][j]
      return [r * cos(a), y, r * sin(a), 0x71ffba]
    },
    false,
  )
  const marks = new Sculpt()
  for (let i = 0; i < 14; i++) {
    const strip = Array.from({ length: 7 }, (_, j) => {
      const a = ((i + j * 0.11) * TAU) / 14
      return [1.43 * cos(a), 0.034, 1.43 * sin(a), 0.035, 0.027]
    })
    marks.sweep(strip, 6, 0xa4ffce, [0, 1, 0])
  }
  const light = paint({ rim: 0.3, fragment: 'outgoingLight+=.59*diffuseColor.rgb;' })
  const hoop = marks.mesh(light, false)
  const badge = star(new Sculpt(), 0, 0, 0, 0.842, 0xffdc24).mesh(
    paint({ gloss: 0.25, fragment: 'outgoingLight+=.24*diffuseColor.rgb;' }),
  )
  slot.add(base.mesh(enamel), trim.mesh(light, false), badge, hoop)
  return (t, loaded) => {
    hoop.rotation.y = t * 0.23
    badge.position.y = 0.215 + 0.017 * sin(t * 3)
    badge.rotation.y = 0.098 * sin(t * 1.88)
    hoop.scale.setScalar(1 + (loaded ? 0.046 : 0.009) * sin(t * 5))
    badge.scale.setScalar(1 + (loaded ? 0.062 : 0.013) * cos(t * 5))
  }
}
