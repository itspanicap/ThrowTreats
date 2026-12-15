import * as T from 'three'
import { Sculpt, TAU, cos, sin, rand } from './mesh.js'
import { star } from './gifts.js'

export function effects(scene) {
  const puffs = new Sculpt().organic(0, 0, 0, 1, 0.83, 1, 0xffffff, 7, 5, 0.134)
  const glint = star(new Sculpt(), 0, 0, 0, 1, 0xffffff, 4, 0.29)
  const ring = new Sculpt().surface(
    2,
    44,
    (i, a) => [(1 - i * 0.073) * cos(a), 0, (1 - i * 0.073) * sin(a), 0xffffff],
    false,
  )
  const batches = [puffs, glint, ring].map((shape) => {
    const m = new T.InstancedMesh(shape.geometry(), new T.MeshBasicMaterial({ side: T.DoubleSide }), 128)
    m.frustumCulled = false
    scene.add(m)
    return m
  })
  const temp = new T.Object3D(),
    color = new T.Color(),
    particles = []
  function stamp(type, x, y, z, r, c, angle = 0) {
    const b = batches[type]
    if (b.count >= 128) return
    temp.position.set(x, y, z)
    temp.rotation.set(type === 1 ? 1.02 : 0, angle, 0, 'XYZ')
    temp.scale.setScalar(r)
    temp.updateMatrix()
    b.setMatrixAt(b.count, temp.matrix)
    b.setColorAt(b.count++, color.set(c))
  }
  function ripple(x, z, large = false) {
    particles.push({
      type: 2,
      x,
      z,
      y: large ? 0.22 : 0.028,
      t: 0,
      life: large ? 0.68 : 0.89,
      r: large ? 2.65 : 1.08,
      c: large ? 0x9dffcc : 0xbcffff,
    })
  }
  function burst(x, y, z, big = false) {
    for (let i = 0; i < (big ? 38 : 9); i++) {
      const a = rand() * TAU,
        s = (0.68 + rand() * 1.6) * (big ? 2 : 0.81)
      particles.push({
        type: 1,
        x,
        y,
        z,
        dx: s * cos(a),
        dz: s * sin(a),
        dy: 2 + rand() * (big ? 5 : 2),
        t: 0,
        life: 0.43 + rand() * 0.61,
        r: (big ? 0.17 : 0.104) * (0.58 + rand()),
        c: [0xffef69, 0xffffff, 0xff5377, 0x94ffd7][i % 4],
      })
    }
    if (big) ripple(x, z, true)
  }
  function footstep(x, z, water) {
    if (water) ripple(x, z)
    for (let i = 0; i < 5; i++)
      particles.push({
        type: 0,
        x,
        y: 0.056,
        z,
        dx: rand() - 0.5,
        dz: rand() - 0.5,
        dy: rand() * (water ? 2.5 : 0.72),
        r: 0.045 + rand() * 0.068,
        c: water ? 0xceffff : 0xf5dbcb,
        t: 0,
        life: rand() * 0.24 + 0.21,
      })
  }
  function update(t, dt, items) {
    for (const b of batches) b.count = 0
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.t += dt
      const f = p.t / p.life
      if (f > 1) {
        particles.splice(i, 1)
        continue
      }
      if (p.type === 2) {
        if (f < 0.94) stamp(2, p.x, p.y, p.z, p.r * (0.13 + 0.87 * f), p.c)
      } else {
        const h = p.y + p.dy * p.t - (p.type === 1 ? 6 : 1) * p.t * p.t
        if (h > 0) stamp(p.type, p.x + p.dx * p.t, h, p.z + p.dz * p.t, p.r * (1 - f * f), p.c, p.dx * f * 3)
      }
    }
    for (const box of items)
      if (box.state === 'free') {
        for (let i = 0; i < 3; i++) {
          const a = i * 2.094 + box.phase + t * 0.97
          const r = Math.max(0, sin(a * 3.74)) ** 5
          if (r > 0.02)
            stamp(
              1,
              box.x + 0.57 * cos(a),
              0.69 + 0.43 * sin(a * 2.74),
              box.z + 0.53 * sin(a),
              r * 0.102,
              0xfff7b2,
            )
        }
      }
    for (let i = 0; i < 18; i++) {
      const f = t * 0.77 + i * 11.2,
        r = 0.09 * Math.max(0, sin(f)) ** 4
      if (r > 0.005) stamp(1, 6 + 2.6 * sin(i * 37), 0.069, 0.12 + 3.1 * cos(i * 21 + f * 0.07), r, 0xffffff)
    }
    for (const b of batches) {
      b.instanceMatrix.needsUpdate = true
      if (b.instanceColor) b.instanceColor.needsUpdate = true
    }
  }
  return { update, burst, footstep, ripple }
}
