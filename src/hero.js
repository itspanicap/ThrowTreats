import * as T from 'three'
import binary from './body.bin?url&inline'
import { Sculpt, paint, matte, sin, cos, smooth, tint, TAU } from './mesh.js'

function santaHat(head) {
  const wool = new Sculpt()
  const red = 0xf51f3b,
    snow = 0xfff6eb
  wool.sweep(
    [
      [0, 0.209, 0, 0.439, 0.421, 0xb70f35],
      [0, 0.347, -0.014, 0.409, 0.382, red],
      [0.017, 0.469, -0.03, 0.335, 0.326, red],
      [0.083, 0.582, -0.042, 0.266, 0.258, red],
      [0.197, 0.654, -0.046, 0.206, 0.197, red],
      [0.34, 0.659, -0.044, 0.154, 0.16, red],
      [0.459, 0.603, -0.035, 0.118, 0.126, 0xe31330],
      [0.536, 0.481, 0.004, 0.072, 0.073, 0xc8092a],
      [0.552, 0.381, 0.035, 0.024, 0.026, red],
    ],
    22,
    red,
    [0, 0, 1],
  )
  const rows = [
    [0.124, 0.399],
    [0.138, 0.455],
    [0.173, 0.49],
    [0.25, 0.496],
    [0.31, 0.47],
    [0.327, 0.427],
    [0.32, 0.378],
  ]
  wool.surface(rows.length, 88, (j, a) => {
    const [y, r] = rows[j],
      k = r + 0.005 * cos(22 * a)
    return [
      k * cos(a),
      y + 0.011 * sin(3 * a) + 0.007 * sin(22 * a),
      0.95 * k * sin(a),
      tint(snow, 0.9 + 0.1 * cos(22 * a)),
    ]
  })
  wool.leaf(-0.18, 0.195, 0.44, 2.94, 0.196, 0.114, 0.066, 0x008c53)
  wool.leaf(-0.18, 0.205, 0.438, 2.03, 0.143, 0.17, 0.061, 0x39bd52)
  for (const [x, y, z] of [
    [-0.207, 0.193, 0.457],
    [-0.133, 0.207, 0.475],
    [-0.181, 0.258, 0.465],
  ])
    wool.organic(x, y, z, 0.05, 0.05, 0.05, 0xff2941, 8, 6, 0.02)
  const hat = wool.mesh(matte)
  hat.position.y = 0.281
  hat.rotation.z = -0.073
  head.add(hat)
  const tail = new T.Group()
  tail.position.set(0.526, 0.467, 0.006)
  hat.add(tail)
  tail.add(new Sculpt().organic(0.024, -0.145, 0.05, 0.146, 0.148, 0.146, snow, 15, 10, 0.093).mesh(matte))
  return tail
}

export function createHero() {
  const bytes = Uint8Array.from(atob(binary.split(',')[1]), (s) => s.charCodeAt(0)).buffer
  const count = new Uint16Array(bytes, 0, 1)[0]
  const pos = Float32Array.from(new Int16Array(bytes, 2, 3 * count), (i) => i / 12000)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(bytes, 2 + count * 6), 1))
  geo.computeVertexNormals()
  const body = new T.SkinnedMesh(
    geo,
    paint({
      color: 0xffbe09,
      rim: 0.48,
      gloss: 0.23,
      fragment: `
    outgoingLight.g*=.75+.25*smoothstep(.25,1.,outgoingLight.r);
    outgoingLight+=vec3(.15,.026,.003)+edge*vec3(.14,.11,.014);
  `,
    }),
  )
  body.castShadow = body.receiveShadow = true
  body.frustumCulled = false
  const bones = []
  function joint(name, parent, x, y, z) {
    const b = new T.Bone()
    b.name = name
    b.position.set(x, y, z)
    parent.add(b)
    bones.push(b)
    return b
  }
  const hips = joint('Hips', body, 0, 0.68, 0)
  const spine = joint('Chest', hips, 0, 0.27, 0)
  const head = joint('Head', spine, 0, 0.446, 0)
  const sides = [-1, 1].map((s) => {
    const suffix = s < 0 ? '.R' : '.L'
    const arm = joint('UpperArm' + suffix, spine, s * 0.293, 0.218, 0)
    const elbow = joint('Elbow' + suffix, arm, s * 0.155, -0.239, -0.018)
    const thigh = joint('Thigh' + suffix, hips, s * 0.158, -0.016, 0)
    const knee = joint('Knee' + suffix, thigh, 0, -0.295, 0.026)
    const foot = joint('Foot' + suffix, knee, s * 0.014, -0.219, -0.035)
    return { s, arm, elbow, thigh, knee, foot }
  })
  const ids = [],
    weights = []
  for (let i = 0; i < pos.length; i += 3) {
    const x = Math.abs(pos[i]),
      y = pos[i + 1],
      base = pos[i] < 0 ? 3 : 8
    const arm = smooth(0.246, 0.411, x) * smooth(0.48, 0.61, y) * (1 - smooth(1.2, 1.36, y))
    const lower = 1 - smooth(0.58, 0.807, y)
    const neck = smooth(1.204, 1.37, y)
    const upper = smooth(0.72, 1.1, y)
    const elbow = 1 - smooth(0.836, 1.02, y),
      knee = 1 - smooth(0.26, 0.48, y),
      foot = 1 - smooth(0.103, 0.236, y)
    const torso = (1 - arm) * (1 - lower)
    const all = [
      [0, torso * (1 - upper)],
      [1, torso * upper * (1 - neck)],
      [2, torso * neck],
      [base, arm * (1 - elbow)],
      [base + 1, arm * elbow],
      [base + 2, lower * (1 - arm) * (1 - knee)],
      [base + 3, lower * (1 - arm) * knee * (1 - foot)],
      [base + 4, lower * (1 - arm) * knee * foot],
    ].sort((a, b) => b[1] - a[1])
    for (const [id, w] of all.slice(0, 4)) {
      ids.push(id)
      weights.push(w)
    }
  }
  geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(ids, 4))
  geo.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  body.normalizeSkinWeights()
  body.bind(new T.Skeleton(bones))
  const tail = santaHat(head)
  let step = 0,
    carry = 0
  function animate(t, dt, speed, loaded, swim) {
    step += dt * (speed * 10.7 + swim * 2)
    carry = T.MathUtils.damp(carry, +loaded, 14, dt)
    const breath = sin(t * 2.85),
      wave = sin(step),
      bounce = sin(step * 2 - 0.65)
    hips.position.y = 0.68 + 0.015 * breath + 0.044 * bounce * speed * (1 - swim) + swim * 0.044 * sin(t * 4)
    hips.rotation.y = 0.118 * wave * speed
    spine.rotation.set(
      0.025 + 0.088 * speed - 0.11 * carry + 0.31 * swim,
      -0.24 * wave * speed * (1 - carry),
      0.038 * wave * speed + 0.023 * breath,
    )
    head.rotation.set(
      -0.082 + 0.026 * sin(t * 2.85 + 0.6) - 0.17 * swim,
      0.096 * sin(t * 1.33) + 0.094 * wave * speed,
      0.046 * sin(t * 1.74),
    )
    tail.rotation.z = 0.16 * sin(t * 2.85) + 0.4 * speed * sin(step - 0.7)
    tail.rotation.x = 0.18 * speed * bounce
    for (const { s, arm, elbow, thigh, knee, foot } of sides) {
      const stride = wave * s * speed,
        bend = Math.max(0, s * cos(step)) * speed
      thigh.rotation.x = -0.64 * stride - 0.39 * bend - 0.22 * swim
      knee.rotation.x = 0.08 + 0.79 * bend + 0.47 * swim
      foot.rotation.x = -0.072 - 0.24 * bend + 0.19 * stride
      arm.rotation.set(
        (0.56 * stride - 0.045) * (1 - carry) - 1.01 * carry - 0.3 * swim,
        -s * carry * 0.17,
        s * (0.036 * breath - 0.16 * carry + swim * (0.72 + 0.37 * wave) * (1 - carry)),
      )
      elbow.rotation.x = -0.11 - 0.24 * Math.max(0, -stride) - 0.63 * carry
    }
    return { wave: wave * speed, lift: hips.position.y - 0.68, step }
  }
  return { body, animate }
}
