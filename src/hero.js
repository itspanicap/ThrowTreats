import * as T from 'three'
import { paint, sin, cos, smooth } from './mesh.js'
import { santaHat } from './hat.js'

export function createHero(bytes) {
  const count = new Uint16Array(bytes, 0, 1)[0]
  const pos = Float32Array.from(new Int16Array(bytes, 2, 3 * count), (i) => i / 12000)
  // Tuck the hidden crown under the fixed cuff. This preserves the closed
  // surface and keeps the head inside the hat through every cloth pose.
  for (let j = 0; j < pos.length; j += 3) {
    const h = pos[j + 1]
    if (h <= 1.811) continue
    const f = smooth(1.811, 2.13, h)
    pos[j] *= 1 - 0.29 * f
    pos[j + 2] = 0.014 + (pos[j + 2] - 0.014) * (1 - 0.29 * f)
    pos[j + 1] = 1.811 + 0.129 * Math.tanh((h - 1.811) / 0.129)
  }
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
    // Below the armpit there's an actual air gap. Never blend across it:
    // the whole mitten, including the low edge and thumb, follows the forearm.
    const shoulder = smooth(0.844, 1.063, y)
    const arm =
      y < 0.5
        ? 0
        : ((1 - shoulder) * smooth(0.31, 0.353, x) + shoulder * smooth(0.218, 0.402, x)) *
          (1 - smooth(1.24, 1.303, y))
    const lower = 1 - smooth(0.58, 0.807, y)
    const neck = smooth(1.204, 1.37, y)
    const upper = smooth(0.72, 1.1, y)
    const elbow = 1 - smooth(0.844, 1.017, y),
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
  const flexHat = santaHat(head)
  const { damp } = T.MathUtils
  let step = 0,
    carry = 0,
    turn = 0,
    pace = 0,
    previousSpeed = 0,
    kick = 0
  function animate(t, dt, speed, loaded, swim, yawVelocity, dx, dz) {
    const acceleration = (speed - previousSpeed) / Math.max(0.001, dt)
    previousSpeed = speed
    kick = damp(kick, T.MathUtils.clamp(acceleration * 0.14, -1, 1), 15, dt)
    pace = damp(pace, speed, 23, dt)
    turn = damp(turn, T.MathUtils.clamp(yawVelocity * 0.074, -1, 1), 12, dt)
    carry = damp(carry, +loaded, 17, dt)
    const run = pace * (1 - swim)
    step += dt * ((6.5 * Math.sqrt(pace) + 7.25 * pace) * (1 - swim) + swim * (2 + 6 * pace))
    const breath = sin(t * 3.05),
      wave = sin(step),
      bounce = -cos(step * 2 - 0.31)
    const free = 1 - carry
    // At mid-stance the supporting knee compresses. At toe-off the hips lift.
    const lift =
      0.016 * breath * (1 - run) +
      (0.061 * bounce + 0.012) * run -
      0.036 * Math.abs(kick) +
      swim * 0.056 * sin(t * 4)
    hips.position.set(-0.046 * run * cos(step), 0.68 + lift, 0)
    hips.rotation.set(
      0.023 * run * bounce,
      -0.154 * wave * run * (0.4 + 0.6 * free),
      0.055 * run * cos(step) - 0.095 * turn,
    )
    spine.rotation.set(
      0.022 + 0.216 * run - 0.129 * carry + 0.33 * swim + 0.123 * kick + 0.032 * run * bounce,
      0.36 * sin(step - 0.21) * run * (0.21 + 0.79 * free) + 0.05 * breath * (1 - run),
      -0.105 * cos(step - 0.3) * run - 0.164 * turn + 0.024 * breath,
    )
    head.rotation.set(
      -0.076 -
        0.14 * run -
        0.17 * swim -
        0.09 * kick +
        0.045 * run * sin(2 * step - 0.92) +
        0.028 * sin(t * 3.05 + 0.6),
      0.123 * sin(t * 1.48) * (1 - run) - 0.177 * wave * run * free + 0.24 * turn,
      0.062 * sin(t * 1.91) * (1 - run) + 0.064 * run * cos(step - 0.44) + 0.112 * turn,
    )
    flexHat(dt, t, step, run, turn, kick, dx, dz)
    for (const { s, arm, elbow, thigh, knee, foot } of sides) {
      const stride = wave * s * run
      const swing = Math.max(0, s * cos(step - 0.08)) * run
      const bend = Math.max(0, s * cos(step + 0.36)) * run
      const plant = Math.max(0, -s * cos(step)) * run
      thigh.rotation.x = -0.82 * stride - 0.65 * swing - 0.168 * plant - 0.22 * swim
      knee.rotation.x = 0.045 + 1.34 * bend + 0.31 * plant + 0.45 * swim
      foot.rotation.x = -0.04 - 0.37 * bend + 0.42 * stride - 0.17 * plant
      const pump = s * sin(step - 0.18) * run
      arm.rotation.set(
        (0.88 * pump - 0.048 + 0.21 * run + 0.052 * sin(t * 3 + s) * (1 - run)) * free -
          1.053 * carry -
          0.32 * swim,
        -s * (carry * 0.16 + run * free * 0.14),
        s * (0.038 * breath + 0.094 * run * free - 0.16 * carry + swim * (0.75 + 0.48 * wave) * free),
      )
      elbow.rotation.x = -0.12 - (0.57 * run + 0.275 * Math.max(0, -pump)) * free - 0.6 * carry
    }
    return { wave: wave * pace, lift, step, turn }
  }
  return { body, animate }
}
