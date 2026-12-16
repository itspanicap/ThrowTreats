import { snow, gold, red, navy, emblem, dollop, fir, candy, crystal, present } from './art.js'
import { sin, cos, TAU, tint, signed } from './mesh.js'

// Keep the props in the same static mesh as their section. Model them in
// local space so that both sides of the path can face the approaching player.
export function place(a, x, y, z, s, yaw, build) {
  const start = a.positions.length,
    normals = a.custom?.length ?? 0
  build(a)
  const c = cos(yaw),
    b = sin(yaw)
  for (let k = start; k < a.positions.length; k += 3) {
    const X = a.positions[k],
      Z = a.positions[k + 2]
    a.positions[k] = x + s * (X * c + Z * b)
    a.positions[k + 1] = y + s * a.positions[k + 1]
    a.positions[k + 2] = z + s * (-X * b + Z * c)
  }
  for (let k = normals; k < (a.custom?.length ?? 0); k += 4) {
    const X = a.custom[k + 1],
      Z = a.custom[k + 3]
    a.custom[k + 1] = X * c + Z * b
    a.custom[k + 3] = -X * b + Z * c
  }
}

// Each square has a sloping bevel, a thin raised rim and a recessed face.
// The snow cornice varies independently from the chocolate seams.
export function chocolate(a, x, z, width, h, angle, phase = 0) {
  const base = 0x542531,
    cocoa = [0x9e5132, 0x92432b, 0xa25838, 0x984b33][phase % 4]
  place(a, x, 0, z, 1, angle, (g) => {
    g.box(0, h * 0.5 - 0.22, 0, width + 0.022, h + 0.46, 1.54, base, 0)
    const n = Math.max(1, Math.round(h / 1.64)),
      height = h / n
    for (let j = 0; j < n; j++) {
      const y = (j + 0.5) * height
      const layers = [
        [1, 0.73, 0.47],
        [0.99, 0.82, 0.65],
        [0.83, 1.026, 1.11],
        [0.76, 1.05, 1.2],
        [0.7, 1.028, 0.76],
        [0.64, 1.012, 0.95],
        [0.12, 1.013, 0.98],
      ]
      g.surface(layers.length, 16, (r, t) => {
        const [f, d, m] = layers[r]
        return [
          signed(cos(t), 0.26) * f * (width * 0.5 - 0.032),
          y - signed(sin(t), 0.26) * f * (height * 0.5 - 0.042),
          d,
          tint(cocoa, m),
        ]
      })
    }
    g.surface(7, 24, (r, t) => {
      const v = [0.7, 0.95, 1, 1.015, 0.94, 0.76, 0.14][r]
      const lip = Math.pow(0.5 + 0.5 * cos(5 * t + phase * 2.23), 3) * 0.21 + 0.08 * sin(2 * t + phase)
      return [
        signed(cos(t), 0.34) * v * (width * 0.5 + 0.135),
        h + [-0.09, -0.14, -0.047, 0.09, 0.23, 0.31, 0.36][r] - lip * Math.max(0, 1 - r * 0.19),
        signed(sin(t), 0.35) * v * 1.13 + 0.046,
        tint(snow, [0.61, 0.71, 0.86, 1, 1, 1.03, 1.03][r]),
      ]
    })
    if (phase % 3 !== 0) {
      const px = (phase % 2 ? -0.21 : 0.23) * width
      g.ball(px, h - 0.061, 1.093, 0.145, snow, 0.27 + 0.09 * (phase % 3), 0.089)
      g.ball(px + 0.2, h - 0.09, 1.087, 0.09, snow, 0.164, 0.074)
    }
  })
}

function bow(a, x, y, z, size, color = red) {
  place(a, x, y, z, size, 0, (g) => {
    for (const d of [-1, 1]) {
      g.sweep(
        [
          [d * 0.07, 0, 0, 0.095],
          [d * 0.41, 0.086, 0.028, 0.237, 0.139],
          [d * 0.57, 0.112, 0.04, 0.249, 0.159],
          [d * 0.64, 0.134, 0.02, 0.19, 0.09],
        ],
        10,
        color,
        [0, 1, 0],
        0.6,
      )
      g.sweep(
        [
          [0, 0, -0.045, 0.12, 0.041],
          [d * 0.16, -0.23, -0.024, 0.126, 0.037],
          [d * 0.31, -0.48, 0.055, 0.116, 0.04],
        ],
        6,
        color,
        [1, 0, 0],
        0.44,
      )
    }
    g.ball(0, 0, 0.089, 0.151, tint(color, 1.35), 0.158, 0.13)
    g.ball(-0.039, 0.051, 0.21, 0.036, 0xffac87)
  })
}
export function peppermint(a, x, z, rise, flipped = false) {
  const n = 48
  const path = (i, t) => {
    const k = i / n
    const u = Math.max(0, k - 0.66) * 10.6
    const radius = 0.115
    const bend = 0.361
    return [
      x + (flipped ? -1 : 1) * (bend * (1 - cos(u)) + radius * cos(u) * cos(t)),
      rise + Math.min(0.66, k) * 2.34 + bend * sin(u) - radius * sin(u) * cos(t),
      z + (flipped ? -1 : 1) * radius * sin(t),
    ]
  }
  for (let k = 0; k < 10; k++) {
    const length = 5
    a.surface(
      length + 1,
      10,
      (j, t) => {
        const i = k * length + j
        return [...path(i, t), k % 2 ? snow : red]
      },
      false,
    )
  }
  const [tipX, tipY] = path(50, Math.PI / 2)
  a.ball(tipX, tipY, z, 0.115, snow)
  bow(a, x, rise + 1.18, z + 0.11, 0.55, red)
}
export function stripedPillar(a, x, z, c) {
  // Duplicate the stripe boundaries to keep the candy stripes sharp.
  const r = 0.21
  a.post(x, 0, z, 0.353, 0.465, navy)
  a.post(x, 0.42, z, 0.37, 0.105, gold)
  a.post(x, 0.53, z, r, 3.43, snow)
  for (let j = -1; j < 5; j++) {
    for (let i = 0; i < 20; i++) {
      const indices = []
      for (const k of [0, 1])
        for (const u of [i, i + 1]) {
          const t = (u * TAU) / 20
          indices.push(
            a.point(
              x + (r + 0.009) * cos(t),
              Math.max(0.53, Math.min(3.858, 0.53 + (j + u / 20) * 0.68 + 0.323 * k)),
              z + (r + 0.009) * sin(t),
              c,
            ),
          )
        }
      const [a0, a1, b0, b1] = indices
      a.indices.push(a0, b0, b1, b1, a1, a0)
    }
  }
  for (const y of [0.53, 3.84]) a.post(x, y, z, 0.276, 0.167, gold, 0.286, 16)
  a.ball(x, 4.078, z, 0.25, navy, 0.23, 0.25)
  emblem(a, x, 4.48, z, 0.524, gold)
  bow(a, x, 3.33, z + 0.24, 0.815, c)
  a.ball(x, 0.12, z, 0.69, snow, 0.28, 0.61)
}
export function lantern(a, x, z, y = 0) {
  place(a, x, y, z, 1, 0, (g) => {
    g.post(0, 0, 0, 0.24, 0.14, navy, 0.24, 8)
    g.post(0, 0.14, 0, 0.195, 0.17, gold, 0.145, 8)
    g.post(0, 0.275, 0, 0.098, 1.27, navy, 0.079)
    g.post(0, 1.53, 0, 0.281, 0.13, gold, 0.32, 8)
    g.post(0, 1.66, 0, 0.228, 0.41, tint(0xffdd7c, 2.4), 0.286, 8)
    for (const s of [-1, 1])
      for (const t of [-1, 1]) g.line([s * 0.17, 1.62, t * 0.17], [s * 0.21, 2.1, t * 0.21], 0.026, navy, 5)
    g.post(0, 2.07, 0, 0.398, 0.23, navy, 0.13, 8)
    g.ball(0, 2.227, 0, 0.355, snow, 0.139, 0.355)
    g.ball(0, 2.391, 0, 0.078, gold)
    bow(g, 0, 1.42, 0.094, 0.479)
  })
}
export function wreath(a, x, y, z, s) {
  for (let k = 0; k < 14; k++) {
    const t = (TAU * k) / 14
    a.ball(
      x + cos(t) * s * 0.52,
      y + sin(t) * s * 0.52,
      z,
      s * 0.183,
      k % 2 ? 0x027b58 : 0x03965a,
      0.174 * s,
      0.124 * s,
      7,
    )
    if (k % 2 === 0)
      a.ball(x + cos(t) * s * 0.51, y + sin(t) * s * 0.51, z + 0.12 * s, s * 0.082, k % 4 ? 0xffcf34 : red)
  }
  bow(a, x, y - 0.407 * s, z + 0.19 * s, s * 0.665)
}
export function gingerbread(a) {
  const baked = 0xca7239,
    icing = 0xfff8e6,
    ink = 0x52212b
  a.ball(0, 1.105, 0, 0.575, baked, 0.775, 0.244, 14)
  for (const d of [-1, 1]) {
    a.sweep(
      [
        [d * 0.18, 0.968, 0, 0.28, 0.21],
        [d * 0.448, 0.409, 0.002, 0.297, 0.202],
        [d * 0.481, 0.231, 0, 0.249, 0.161],
        [d * 0.49, 0.17, 0, 0.154, 0.102],
      ],
      10,
      baked,
      [1, 0, 0],
    )
    const lift = d === 1 ? 0.36 : -0.154
    a.sweep(
      [
        [d * 0.3, 1.42, 0, 0.248, 0.176],
        [d * 0.818, 1.42 + lift * 0.81, 0.003, 0.232, 0.178],
        [d * 0.948, 1.42 + lift, 0.002, 0.192, 0.149],
        [d * 1.02, 1.42 + lift * 1.09, 0.002, 0.121, 0.108],
      ],
      9,
      baked,
      [0, 1, 0],
    )
    for (let i = 0; i < 2; i++) {
      const pts = []
      for (let j = 0; j < 9; j++) {
        const v = j * 0.044 - 0.176,
          u = 0.036 * cos(j * 2.32)
        pts.push(
          i
            ? [d * (0.75 + u - 0.48 * v * lift), 1.426 + 0.73 * lift + v, 0.181 - v * v * 1.6, 0.034]
            : [d * (0.412 + v), 0.427 + u, 0.208 - v * v, 0.034],
        )
      }
      a.sweep(pts, 6, icing)
    }
  }
  a.ball(0, 2, 0, 0.664, baked, 0.618, 0.26, 16)
  for (const d of [-1, 1]) {
    a.ball(d * 0.218, 2.052, 0.243, 0.073, ink, 0.092, 0.036)
    a.ball(d * 0.207, 2.093, 0.272, 0.023, snow)
    a.ball(d * 0.395, 1.907, 0.219, 0.099, 0xff7180, 0.062, 0.025)
  }
  a.sweep(
    Array.from({ length: 10 }, (_, k) => [
      (k - 4.5) * 0.044,
      1.866 - 0.101 * sin((k * Math.PI) / 9),
      0.25,
      0.032,
    ]),
    7,
    icing,
  )
  a.sweep(
    Array.from({ length: 19 }, (_, k) => [
      (k - 9) * 0.052,
      2.375 + 0.047 * sin(k * 1.03),
      0.173 - (k - 9) ** 2 * 0.0016,
      0.036,
    ]),
    6,
    icing,
  )
  bow(a, 0, 1.421, 0.245, 0.612)
  a.ball(0, 1.046, 0.25, 0.09, 0xffd03b)
  a.ball(0, 0.766, 0.229, 0.091, 0x19e8c6)
}

function sundae(a, color) {
  // Diagonal waffle lattice, rolled rim, two scoops and a cherry.
  a.post(0, 0.025, 0, 0.127, 1.416, 0xd27a2e, 0.606, 16)
  for (const d of [-1, 1])
    for (let j = 0; j < 8; j++) {
      a.sweep(
        Array.from({ length: 10 }, (_, k) => {
          const t = (TAU * j) / 8 + d * 1.84 * Math.log(0.35 + k / 9)
          const r = 0.149 + k * 0.05
          return [r * cos(t), 0.093 + 0.149 * k, r * sin(t), 0.021]
        }),
        5,
        0xffb254,
      )
    }
  a.post(0, 1.36, 0, 0.634, 0.118, 0xffb04b, 0.657, 18)
  dollop(a, 0, 1.741, 0, 0.784, color)
  dollop(a, -0.043, 2.397, 0.029, 0.605, snow)
  for (let i = 0; i < 17; i++) {
    const t = 2.4 * i,
      r = 0.529 - 0.017 * i
    const y = 2.397 + 0.526 * Math.sqrt(1 - (r / 0.61) ** 2)
    a.line(
      [r * cos(t), y, r * sin(t)],
      [r * cos(t) + 0.079, y + 0.046, r * sin(t) + 0.048],
      0.031,
      [red, gold, 0x18c6ff, 0xf253a5][i % 4],
      6,
    )
  }
  a.ball(0, 2.969, 0, 0.195, red)
  a.sweep(
    [
      [0, 3.04, 0, 0.03],
      [0.047, 3.245, 0, 0.022],
      [0.187, 3.316, 0, 0.009],
    ],
    6,
    0x602f21,
  )
}
function berry(a) {
  const contour = [
    [0, 0.04],
    [0.14, 0.31],
    [0.581, 0.71],
    [0.97, 0.88],
    [1.294, 0.85],
    [1.52, 0.643],
    [1.616, 0.32],
    [1.59, 0.034],
  ]
  a.profile(contour, 18, 0xf62150)
  for (let k = 1; k < 5; k++) {
    const [y, r] = contour[k]
    for (let j = 0; j < 9; j++) {
      const t = (TAU * (j + 0.5 * k)) / 9
      a.ball(r * cos(t), y, r * sin(t), 0.037, 0xffcf78, 0.071, 0.037, 6)
    }
  }
  for (let k = 0; k < 8; k++) {
    const t = (k * TAU) / 8
    a.sweep(
      [
        [0, 1.661, 0, 0.081, 0.042],
        [0.401 * cos(t), 1.734, 0.401 * sin(t), 0.246, 0.066],
        [0.793 * cos(t), 1.475, 0.793 * sin(t), 0.016, 0.018],
      ],
      7,
      k % 2 ? 0x55c134 : 0x15ac4b,
      [-sin(t), 0, cos(t)],
    )
  }
  a.line([0, 1.601, 0], [0.129, 1.941, 0], 0.09, 0x358d3c)
}
function macaron(a, c) {
  for (const h of [0.19, 0.535]) {
    a.ball(0, h, 0, 0.646, c, 0.203, 0.646, 13)
    a.post(0, h < 0.3 ? 0.178 : 0.452, 0, 0.631, 0.091, tint(c, 0.8), 0.637, 16)
  }
  a.post(0, 0.268, 0, 0.608, 0.186, 0xfff3ce, 0.61, 16)
}
const recipes = [
  ['sundae', 'pine', 'cookie', 'lamp', 'pine', 'cane', 'cookie', 'sundae'],
  ['berry', 'pop', 'cake', 'lamp', 'sundae', 'berry', 'pine', 'pop'],
  ['ice', 'cake', 'pine', 'sundae', 'lamp', 'ice', 'cane', 'cake'],
]
export function vignette(a, side, z, i, k, color, lights = []) {
  const x = side * 5.97,
    theme = recipes[i]
  const item = theme[(k + (side > 0 ? 3 : 0)) % theme.length]
  const size = 0.87 + 0.06 * ((k * 3 + side + 1) % 4)
  const yaw = -side * 0.69
  const decorate = (g) => {
    switch (item) {
      case 'sundae':
        sundae(g, color)
        break
      case 'cookie':
        gingerbread(g)
        break
      case 'pine':
        fir(g, 0, 0, 0.93, true)
        break
      case 'cane':
        peppermint(g, 0, 0, 0.14)
        peppermint(g, -0.33, -0.21, 0.48, true)
        break
      case 'lamp':
        lantern(g, 0, 0)
        lights.push([x, 0.54 + 1.87 * size, z, 1.65, 0.6])
        break
      case 'berry':
        berry(g)
        break
      case 'pop':
        candy(g, 0, 0, 0.866)
        break
      case 'cake':
        macaron(g, color)
        place(g, 0, 0.682, -0.08, 1, 0, (m) => macaron(m, i === 2 ? 0xa683ff : 0xff73b2))
        place(g, 0.033, 1.36, 0, 0.71, 0, (m) => macaron(m, 0xffcf89))
        break
      case 'ice':
        crystal(g, 0, 0, 0.987)
        break
    }
  }
  place(a, x, 0.54, z, size, yaw, decorate)
  if (item === 'cake' || item === 'berry' || item === 'ice') {
    place(a, x - side * 0.45, 0.526, z + 1.02, 0.49, yaw, (g) => macaron(g, color))
  } else if (item === 'pine' || item === 'lamp')
    place(a, x - side * 0.49, 0.578, z + 0.84, 0.737, 0.245, (g) => present(g, 0, 0, 1, red, gold))
  else if (item === 'cookie') peppermint(a, x + side * 0.388, z - 0.795, 0.36, side > 0)
}
