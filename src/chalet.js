import * as T from 'three'
import { Art, snow, gold, navy, red, sign, dollop } from './art.js'
import { place, wreath } from './winter.js'
import { glow } from './powder.js'
import { stalls } from './game.js'
import { cos, sin, tint, enamel, clock } from './mesh.js'

const oak = 0x99432b,
  maple = 0xdf8545,
  cocoa = 0x5d2631,
  vanilla = 0xffe3a0
const windowLight = new T.Color(3.64, 1.21, 0.235),
  bulb = new T.Color(5, 2.84, 0.86)
const designs = {
  shop: [0x277ce6, 0x123e8c, 0x49dcff, 'SHOVELS', '#227fdc'],
  speed: [0xfa493b, 0xa3263c, 0xffac32, 'SPEED', '#e9463a'],
  sell: [0x02b780, 0x08615b, 0x76f6af, 'SELL', '#029d79'],
}
function roof(a, paint, shadow, lights) {
  // Stepped log gable, a pitched roof, snowy overhangs and gingerbread trim.
  for (let j = 0; j < 6; j++)
    a.box(0, 2.697 + 0.265 * j, 0, 3.72 - 0.61 * j, 0.275, 2.15, j % 2 ? oak : 0xb55730, 0.044)
  for (const d of [-1, 1]) {
    const angle = -d * 0.568
    a.box(d * 1.1, 3.49, 0, 2.674, 0.255, 2.936, shadow, 0.075, 0, 0, angle)
    a.box(d * 1.1, 3.49, 1.454, 2.682, 0.303, 0.192, paint, 0.074, 0, 0, angle)
    a.box(d * 1.1, 3.482, 1.56, 2.642, 0.089, 0.052, vanilla, 0.02, 0, 0, angle)
    a.box(d * 1.1, 3.741, 0.007, 2.832, 0.361, 3.098, snow, 0.17, 0, 0, angle)
    for (let j = 0; j < 7; j++) {
      const x = d * (0.172 + j * 0.324)
      const y = 4.441 - Math.abs(x) * 0.637
      a.ball(x, y - 0.057, 1.494, 0.228, snow, 0.15 + 0.082 * sin(7 * x), 0.155)
      if (j % 2 === 0) a.ball(x, y - 0.108, 1.505, 0.085, snow, 0.196, 0.079)
      a.ball(x, y - 0.434, 1.585, 0.063, bulb)
      lights.push([x, y - 0.434, 1.585, 0.51, 0.34])
    }
  }
  a.box(0, 4.405, 0, 0.379, 0.35, 3.13, snow, 0.148)
  // Chimney with alternating brick courses and a soft lip of snow.
  for (let j = 0; j < 5; j++)
    a.box(1.387, 3.35 + j * 0.196, -0.634, 0.518, 0.197, 0.552, j % 2 ? 0xb44835 : 0x963233, 0.04)
  a.box(1.387, 4.319, -0.634, 0.68, 0.19, 0.7, cocoa, 0.062)
  a.box(1.387, 4.448, -0.634, 0.72, 0.177, 0.724, snow, 0.082)
  a.box(1.387, 4.54, -0.634, 0.382, 0.023, 0.382, 0x63485a, 0)
  // A small illuminated round attic window with a cross sash.
  a.sweep(
    [
      [0, 3.657, 1.099, 0.414],
      [0, 3.657, 1.225, 0.396],
    ],
    24,
    maple,
  )
  a.sweep(
    [
      [0, 3.657, 1.225, 0.325],
      [0, 3.657, 1.244, 0.314],
    ],
    24,
    windowLight,
  )
  a.box(0, 3.657, 1.267, 0.046, 0.653, 0.067, oak)
  a.box(0, 3.657, 1.267, 0.653, 0.046, 0.067, oak)
  lights.push([0, 3.67, 1.24, 1.16, 0.33])
}

function shopkeeper(a, x, y, z, c) {
  place(a, x, y, z, 1, 0, (g) => {
    g.ball(0, 0.178, 0, 0.33, snow, 0.282, 0.294, 12)
    g.ball(0, 0.49, 0, 0.375, snow, 0.326, 0.356, 16)
    g.post(0, 0.174, 0, 0.295, 0.135, c, 0.31, 16)
    for (const d of [-1, 1]) {
      g.ball(d * 0.129, 0.517, 0.306, 0.039, navy, 0.057, 0.032)
      g.ball(d * 0.205, 0.446, 0.277, 0.059, 0xff8890, 0.036, 0.031)
      g.ball(d * 0.301, 0.114, 0.21, 0.106, c)
    }
    g.sweep(
      [
        [0, 0.444, 0.33, 0.059],
        [-0.08, 0.43, 0.54, 0.012],
      ],
      9,
      0xff771a,
    )
    g.ball(0.017, 0.756, 0, 0.346, c, 0.303, 0.337, 14)
    g.ball(0.118, 1.064, 0, 0.131, snow)
    g.post(0, 0.646, 0, 0.37, 0.128, snow, 0.367, 18)
  })
}

function wares(a, type, c) {
  shopkeeper(a, -0.779, 1.136, 1.22, c)
  if (type === 'shop') {
    for (let k = -1; k <= 1; k++) {
      const x = 0.555 + k * 0.49
      const color = [0x73a8d0, red, 0x994dff][k + 1]
      a.line([x - 0.039, 1.432, 1.21], [x + 0.058, 2.194, 1.21], 0.044, oak)
      a.box(x + 0.054, 2.14, 1.22, 0.307, 0.112, 0.124, color, 0.042, 0, 0, -0.124)
      a.box(x, 1.49, 1.22, 0.421, 0.469, 0.123, color, 0.065, -0.21, 0, -0.124)
      for (const d of [-1, 0, 1])
        a.box(x + d * 0.098, 1.47, 1.295, 0.027, 0.28, 0.032, vanilla, 0, -0.21, 0, -0.124)
      a.box(x - 0.043, 1.263, 1.29, 0.449, 0.098, 0.148, snow, 0.036, 0, 0, -0.124)
    }
  } else if (type === 'sell') {
    for (let k = 0; k < 3; k++) {
      const x = 0.065 + 0.48 * k
      a.post(x, 1.167, 1.252, 0.065, 0.408, 0xe58134, 0.197)
      a.post(x, 1.474, 1.252, 0.198, 0.079, 0xffb844, 0.212)
      dollop(a, x, 1.681, 1.252, 0.237, [0xff5990, 0xfff9eb, 0x32efc9][k])
      a.ball(x + 0.051, 1.89, 1.28, 0.079, red)
    }
  }
}

function speedStation() {
  const a = new Art(),
    lights = []
  for (const d of [-1, 1]) {
    const x = d * 1.64
    a.post(x, 0, -0.6, 0.133, 3.25, red)
    for (let k = 0; k < 6; k++) a.post(x, k * 0.445 + 0.23, -0.6, 0.138, 0.19, snow)
    a.ball(x, 3.318, -0.6, 0.188, gold)
    a.ball(x, 0, -0.6, 0.67, snow, 0.32, 0.64)
    a.post(x, 1.856, -0.59, 0.205, 0.404, bulb)
    a.post(x, 2.22, -0.59, 0.273, 0.126, oak, 0.086)
    lights.push([x, 2.04, -0.52, 1.44, 0.58])
    // Training belt and runners stay behind the interaction zone.
    a.box(0.956 * d, 0.221, 0.079, 0.237, 0.401, 2.316, red, 0.105)
    a.box(0.956 * d, 0.412, 0.079, 0.152, 0.042, 2.112, vanilla)
    a.line([0.96 * d, 0.27, -0.119], [0.96 * d, 1.42, -0.468], 0.086, navy)
    a.line([0.96 * d, 1.42, -0.468], [0.96 * d, 1.21, 0.442], 0.091, red)
    a.ball(0.96 * d, 1.21, 0.442, 0.095, gold)
    for (let j = 0; j < 2; j++) {
      const y = 0.29 + j * 0.484
      for (const side of [-1, 1])
        a.line(
          [x + side * 0.19 - 0.1, y, 0.776],
          [x + side * 0.19 + 0.1, y, 0.776],
          0.235,
          j ? 0xe93155 : navy,
          12,
        )
      a.line([x - 0.33, y, 0.776], [x + 0.33, y, 0.776], 0.08, 0x93ccee)
    }
  }
  a.box(0, 0.178, 0.079, 1.839, 0.318, 2.248, navy, 0.122)
  for (let j = 0; j < 12; j++) a.box(0, 0.337, 1.045 - j * 0.175, 1.628, 0.023, 0.138, 0x48516a)
  for (const d of [-1, 1])
    for (const z of [0.42, 0.83]) a.box(0.175 * d, 0.362, z, 0.411, 0.033, 0.112, gold, 0.01, 0, -d * 0.52)
  a.box(0, 1.43, -0.458, 2.19, 0.566, 0.247, navy, 0.108, -0.423)
  a.box(0, 1.46, -0.318, 1.81, 0.344, 0.077, 0x123953, 0.03, -0.423)
  for (let k = 0; k < 9; k++)
    a.box(
      -0.68 + k * 0.17,
      1.409 + k * 0.009,
      -0.269,
      0.116,
      0.087 + k * 0.02,
      0.045,
      tint(0x26ffea, 2),
      0,
      -0.423,
    )
  a.box(0, 2.747, -0.57, 3.519, 0.919, 0.433, oak, 0.119)
  a.box(0, 3.21, -0.57, 3.588, 0.261, 0.68, snow, 0.12)
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.264,
      y = 3.459 + 0.24 * cos(j * 0.392)
    a.ball(x, y, -0.442, 0.082, j % 2 ? gold : bulb)
    lights.push([x, y, -0.442, 0.471, 0.241])
    if (j > -5) a.line([x - 0.264, 3.459 + 0.24 * cos((j - 1) * 0.392), -0.442], [x, y, -0.442], 0.024, navy)
  }
  return { a, lights }
}

export function buildChalet(type) {
  if (type === 'speed') return speedStation()
  const [c, dark, accent] = designs[type]
  const a = new Art(),
    lights = []
  a.box(0, 0.16, 0, 3.688, 0.296, 2.336, cocoa, 0.107)
  a.box(0, 0.56, 0, 3.523, 0.81, 2.192, dark, 0.064)
  a.box(0, 1.722, -0.225, 3.343, 1.863, 1.805, oak, 0.052)
  for (let j = -5; j <= 5; j++)
    a.box(j * 0.294, 0.583, 1.122, 0.282, 0.732, 0.171, j % 2 ? c : tint(c, 0.85), 0.029)
  a.box(0, 0.316, 1.196, 3.53, 0.129, 0.106, maple)
  a.box(0, 1.05, 1.132, 3.798, 0.214, 0.702, maple, 0.077)
  a.box(0, 1.075, 1.394, 3.82, 0.122, 0.217, vanilla, 0.049)
  a.box(0, 1.822, 0.744, 3.16, 1.525, 0.164, windowLight)
  for (let i = -2; i <= 2; i++) a.box(i * 0.61, 1.876, 0.845, 0.058, 1.516, 0.108, oak)
  a.box(0, 2.063, 0.858, 3.26, 0.062, 0.104, oak)
  lights.push([0, 1.81, 0.97, 2.27, 0.217])
  for (const d of [-1, 1]) {
    a.box(d * 1.578, 1.407, 1.019, 0.257, 2.373, 0.278, oak)
    a.box(d * 1.578, 1.327, 1.17, 0.119, 2.378, 0.068, maple)
    for (const y of [0.385, 0.951, 2.387]) a.box(d * 1.578, y, 1.03, 0.316, 0.14, 0.337, accent)
    // Paneled sides with lit windows, painted shutters and snow sills.
    for (let j = 0; j < 8; j++)
      a.box(d * 1.715, 0.417 + j * 0.287, -0.023, 0.178, 0.283, 2.237, j % 2 ? oak : 0xba5f37, 0.04)
    a.box(d * 1.822, 1.696, -0.095, 0.117, 1.211, 1.252, cocoa)
    a.box(d * 1.887, 1.696, -0.095, 0.068, 1.018, 1.021, windowLight)
    a.box(d * 1.941, 1.696, -0.095, 0.06, 1.038, 0.084, oak)
    a.box(d * 1.941, 1.696, -0.095, 0.06, 0.084, 1.038, oak)
    for (const k of [-1, 1]) a.box(d * 1.902, 1.696, -0.095 + k * 0.766, 0.096, 1.19, 0.298, c)
    a.box(d * 1.901, 1.064, -0.095, 0.301, 0.176, 1.577, snow, 0.073)
    lights.push([d * 1.963, 1.72, -0.095, 1.65, 0.34])
    a.ball(d * 1.578, 0.019, 0.793, 0.658, snow, 0.332, 0.799)
    // Brass pendants at the ends of the counter.
    a.line([d * 1.672, 2.61, 1.361], [d * 1.672, 2.056, 1.361], 0.027, cocoa)
    a.post(d * 1.672, 1.731, 1.361, 0.138, 0.374, bulb, 0.172, 8)
    a.post(d * 1.672, 2.074, 1.361, 0.221, 0.163, cocoa, 0.071, 8)
    a.post(d * 1.672, 1.681, 1.361, 0.174, 0.097, gold, 0.172, 8)
    lights.push([d * 1.672, 1.921, 1.383, 1.215, 0.551])
  }
  wares(a, type, c)
  roof(a, c, dark, lights)
  a.box(0, 2.698, 1.317, 3.567, 0.861, 0.31, dark, 0.121, -0.176)
  a.box(0, 3.124, 1.263, 3.556, 0.133, 0.385, snow, 0.063)
  for (const d of [-1, 1]) wreath(a, d * 1.763, 2.648, 1.527, 0.539)
  for (let j = -13; j <= 13; j++) {
    const x = j * 0.123,
      y = 0.781 + 0.119 * cos(x * 4)
    a.ball(x, y, 1.292, 0.127, j % 2 ? 0x00815a : 0x056448, 0.137, 0.105, 7)
    if (j % 3 === 0) {
      a.ball(x, y - 0.047, 1.405, 0.078, j % 2 ? red : bulb)
      if (j % 2 === 0) lights.push([x, y - 0.047, 1.405, 0.548, 0.395])
    }
  }
  return { a, lights }
}

export function chalet(scene, type) {
  const { x, z, angle } = stalls[type],
    group = new T.Group()
  const { a, lights } = buildChalet(type)
  const mat = enamel.clone()
  mat.onBeforeCompile = enamel.onBeforeCompile
  mat.customProgramCacheKey = enamel.customProgramCacheKey
  a.attach(group, 0, 0, 0, 0, mat)
  glow(group, lights)
  group.position.set(x, 0, z)
  group.rotation.y = angle
  group.userData.occluder = { x, z }
  const [, , , name, ink] = designs[type]
  sign(group, name, ink, 3.212, 0, 2.738, type === 'speed' ? -0.228 : 1.522, 0.767, -0.176)
  if (type === 'sell') group.scale.setScalar(0.937)
  scene.add(group)
}

// Four overlapping puffs per chimney, animated in one draw call. The fade
// keeps the plume clear of navigation buttons and the upper edge of the view.
export function chimneySmoke(scene) {
  const geometry = new T.BufferGeometry(),
    corners = [],
    centers = [],
    indices = []
  for (const [type, stall] of Object.entries(stalls)) {
    if (type === 'speed') continue
    const { x, z, angle } = stall,
      s = type === 'sell' ? 0.937 : 1
    const cx = x + s * (1.387 * cos(angle) - 0.634 * sin(angle)),
      cz = z - s * (1.387 * sin(angle) + 0.634 * cos(angle))
    for (let k = 0; k < 4; k++) {
      const i = centers.length / 3
      for (const [u, v] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        centers.push(cx, 4.548 * s, cz)
        corners.push(u, v, k * 0.25 + angle)
      }
      indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
    }
  }
  geometry.setAttribute('position', new T.Float32BufferAttribute(centers, 3))
  geometry.setAttribute('puff', new T.Float32BufferAttribute(corners, 3))
  geometry.setIndex(indices)
  const smoke = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      uniforms: { time: clock },
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float time; attribute vec3 puff; varying vec2 coord; varying float alpha;
    void main(){
      float t=fract(time*.36+puff.z);
      coord=puff.xy;
      vec3 drift=vec3(t*(.65+.235*sin(time*2.-4.*t)),1.98*t,-.22*t);
      vec4 p=modelViewMatrix*vec4(position+drift,1.);
      p.xy+=coord*(.184+.552*t);
      gl_Position=projectionMatrix*p;
      alpha=.45*(1.-t)*smoothstep(0.,.19,t);
    }`,
      fragmentShader: `varying vec2 coord;varying float alpha;
    void main(){gl_FragColor=vec4(.993,.962,1.,alpha*(1.-smoothstep(.16,.93,dot(coord,coord))));}`,
    }),
  )
  scene.add(smoke)
}
