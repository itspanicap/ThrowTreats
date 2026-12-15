import * as T from 'three'
import { createRig } from './hero.js'
import { Sculpt, cos, sin, disk, matte, enamel, vec, smooth } from './mesh.js'

export const neighborSite = { x: -2.02, z: -1.46, r: 0.69 }

function outfit(head, spine) {
  const cap = new Sculpt(),
    beard = new Sculpt(),
    eyes = new Sculpt()
  const fleece = 0xffe0ac,
    leather = 0x88402c,
    wool = 0xfffcf0,
    ink = 0x281b2b
  cap.profile(
    [
      [0.406, 0.444, 0.425],
      [0.485, 0.528, 0.463],
      [0.652, 0.505, 0.439],
      [0.764, 0.401, 0.349],
      [0.813, 0.261, 0.221],
      [0.826, 0.094, 0.081],
    ],
    24,
    leather,
    0.78,
  )
  // Fluffy front flap, two rounded earflaps and edge piping on a leather ushanka.
  cap.profile(
    [
      [0.438, 0.309, 0.072, 0, 0.416],
      [0.465, 0.399, 0.117, 0, 0.42],
      [0.548, 0.443, 0.141, 0, 0.406],
      [0.65, 0.427, 0.144, 0, 0.395],
      [0.729, 0.361, 0.112, 0, 0.377],
      [0.75, 0.293, 0.066, 0, 0.372],
    ],
    20,
    fleece,
    0.65,
  )
  for (const s of [-1, 1]) {
    cap.profile(
      [
        [0.031, 0.052, 0.105, s * 0.481, 0.007],
        [0.069, 0.1, 0.17, s * 0.487],
        [0.21, 0.112, 0.2, s * 0.477],
        [0.434, 0.102, 0.229, s * 0.461],
        [0.588, 0.076, 0.211, s * 0.447],
      ],
      16,
      leather,
      0.8,
    )
    cap.sweep(
      [
        [s * 0.488, 0.067, 0.045, 0.039],
        [s * 0.493, 0.128, 0.172, 0.033],
        [s * 0.47, 0.338, 0.219, 0.038],
        [s * 0.437, 0.534, 0.246, 0.045],
      ],
      7,
      fleece,
    )
    cap.sweep(
      [
        [0, 0.788, -0.28, 0.013],
        [s * 0.19, 0.804, -0.123, 0.012],
        [s * 0.25, 0.8, 0.124, 0.012],
        [s * 0.307, 0.742, 0.312, 0.014],
      ],
      6,
      0xb1663a,
    )
    cap.organic(s * 0.489, 0.16, 0.187, 0.052, 0.051, 0.035, 0xfbbb44, 8, 5, 0.012)
    // Tufts of beard taper along the cheeks, then curve into a split moustache.
    for (let j = 0; j < 4; j++) {
      const alpha = 0.19 + j * 0.311
      beard.organic(
        s * 0.404 * sin(alpha),
        0.003 + j * 0.057,
        0.417 * cos(alpha),
        0.14,
        0.204 - j * 0.011,
        0.132,
        wool,
        10,
        7,
        0.094,
        s * 0.026,
      )
    }
    beard.sweep(
      [
        [s * 0.006, 0.145, 0.498, 0.054],
        [s * 0.092, 0.142, 0.503, 0.078],
        [s * 0.194, 0.112, 0.47, 0.068],
        [s * 0.29, 0.129, 0.397, 0.041],
        [s * 0.321, 0.169, 0.363, 0.004],
      ],
      9,
      0xfff1cd,
      [0, 1, 0],
    )
    eyes.organic(s * 0.175, 0, 0.419, 0.046, 0.067, 0.033, ink, 10, 6, 0.008)
    eyes.organic(s * 0.163, 0.022, 0.449, 0.014, 0.016, 0.007, 0xffffff, 7, 4, 0.01)
    beard.organic(s * 0.285, 0.214, 0.368, 0.068, 0.033, 0.027, 0xff7a57, 9, 5, 0.024)
    cap.sweep(
      [
        [s * 0.085, 0.379, 0.439, 0.019],
        [s * 0.158, 0.392, 0.418, 0.031],
        [s * 0.233, 0.385, 0.373, 0.018],
      ],
      7,
      wool,
    )
  }
  beard.organic(0, 0.205, 0.479, 0.095, 0.078, 0.084, 0xfa8341, 12, 8, 0.021)
  cap.organic(0, 0.593, 0.543, 0.083, 0.082, 0.038, 0xe59423, 10, 7, 0.027)
  cap.organic(0, 0.6, 0.563, 0.06, 0.058, 0.025, 0xffcf49, 10, 7, 0.009)
  const scarf = new Sculpt()
  scarf.profile(
    [
      [0.242, 0.313, 0.244],
      [0.266, 0.359, 0.286],
      [0.345, 0.374, 0.301],
      [0.394, 0.305, 0.247],
    ],
    18,
    0xdb1932,
  )
  scarf.sweep(
    [
      [0.234, 0.295, 0.171, 0.106, 0.05],
      [0.266, 0.158, 0.226, 0.101, 0.052],
      [0.214, 0.045, 0.248, 0.104, 0.042],
      [0.198, -0.046, 0.249, 0.11, 0.04, 0xffad35],
      [0.196, -0.079, 0.252, 0.102, 0.039],
    ],
    8,
    0xf82f31,
    [1, 0, 0],
    0.41,
  )
  for (const h of [-0.127, 0.016, 0.159]) scarf.organic(0, h, 0.27, 0.035, 0.037, 0.032, 0xffc53b, 7, 5, 0.01)
  const lids = eyes.mesh(enamel)
  lids.position.y = 0.291
  head.add(cap.mesh(matte), beard.mesh(matte), lids)
  spine.add(scarf.mesh(matte))
  return lids
}

export function neighbor(scene, bytes) {
  const { body, spine, head, sides } = createRig(bytes, true)
  const { x, z } = neighborSite
  body.name = 'Neighbor'
  body.scale.setScalar(1.106)
  body.position.set(x, 0.002, z)
  const lids = outfit(head, spine)
  scene.add(body)
  disk(scene, x, 0.013, z, 0.76, 0.56, 0.52)
  const anchor = vec()
  let gaze = 0.62
  const { damp, clamp } = T.MathUtils
  function animate(t, dt, px, pz) {
    const dx = px - x,
      dz = pz - z,
      distance = Math.hypot(dx, dz)
    const near = 1 - smooth(4, 8, distance)
    const target = clamp(Math.atan2(dx, Math.max(0.25, dz)), -0.92, 1.1)
    gaze = damp(gaze, 0.31 + near * (target - 0.31), 5.6, dt)
    body.rotation.y = 0.125 + gaze * 0.17
    spine.rotation.set(0.012, 0.067 * gaze, -0.018 * sin(t * 2))
    spine.scale.y = 1 + 0.012 * sin(t * 2.34)
    head.rotation.set(-0.481 + 0.051 * sin(t * 2.6), 0.6 * gaze - 0.062, -0.064 + 0.028 * sin(t * 2.55))
    lids.scale.y = 1 - 0.95 * Math.pow(Math.max(0, cos(1.74 * t - 3.2)), 210)
    const cycle = (t + 0.76) % 4.85
    const wave = (smooth(0, 0.46, cycle) - smooth(2.48, 3.05, cycle)) * (0.32 + 0.68 * near)
    for (const { s, arm, elbow } of sides) {
      const a = s < 0 ? wave : 0
      arm.rotation.set(-0.11 + 0.02 * a, -0.19 * a, s * (-0.396 + a * (1.399 + 0.073 * sin(t * 8.8))))
      elbow.rotation.set(-0.127 - 0.084 * a, 0, s * a * (1.065 + 0.382 * sin(t * 8.8 - 0.28)))
    }
  }
  function project(camera) {
    anchor.set(0, 0.908, 0)
    head.localToWorld(anchor).project(camera)
    return anchor
  }
  return { body, animate, project }
}
