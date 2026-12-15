import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as T from 'three'
import { joystick } from '../src/controls.js'
import { createHero } from '../src/hero.js'
import { sunTracker } from '../src/shadows.js'
import { lengths, synthesize, rate } from '../src/timbres.js'
import { lifecycle } from '../src/platform.js'
import { crates } from '../src/crates.js'

const load = () => createHero(Uint8Array.from(readFileSync('src/body.bin')).buffer)

test('touch stays inside the bezel even on a diagonal and at the edges', () => {
  for (const [width, height, r] of [
    [300, 650, 46],
    [2048, 1536, 88],
    [1200, 600, 52],
  ]) {
    for (let angle = 0; angle < 6.28; angle += 0.26) {
      const track = joystick(0, 0, r, width, height)
      const origin = track(0, 0)
      assert.equal(origin.x, 0)
      assert.equal(origin.z, 0)
      const x = Math.cos(angle),
        z = Math.sin(angle)
      let a = track(300 * x, 300 * z)
      assert.ok(Math.abs(a.x - x) + Math.abs(a.z - z) < 1e-6)
      assert.ok(Math.hypot(a.knobX, a.knobY) < r * 0.51)
      assert.ok(a.left >= r && a.top >= r && a.left <= width - r && a.top <= height - r)
      a = track((300 - r * 0.32) * x, (300 - r * 0.32) * z)
      assert.ok(Math.hypot(a.x, a.z) < 0.36)
    }
  }
})

test('palms, thumbs and fingertips stay rigid relative to their own forearm', () => {
  const { body } = load(),
    a = body.geometry.attributes
  let palms = 0
  for (let i = 0; i < a.position.count; i++) {
    const x = a.position.getX(i),
      y = a.position.getY(i)
    if (Math.abs(x) < 0.36 || y > 0.825 || y < 0.51) continue
    assert.equal(a.skinIndex.getX(i), x < 0 ? 4 : 9)
    assert.equal(a.skinWeight.getX(i), 1)
    palms++
  }
  assert.ok(palms > 300)
})
test('stocking trails movement, with the head always underneath its fixed seat', () => {
  const { body, animate } = load()
  const pom = body.getObjectByName('Pom'),
    hat = body.getObjectByName('Stocking')
  const pos = new T.Vector3(),
    origin = new T.Vector3()
  for (const [x, z] of [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ]) {
    body.rotation.y = Math.atan2(x, z)
    for (let i = 0; i < 90; i++) {
      animate(i / 60, 1 / 60, 1, false, 0, 0, x * 4.56, z * 4.56)
      body.updateMatrixWorld(true)
      if (i < 40) continue
      const offset = pom.getWorldPosition(pos).sub(hat.getWorldPosition(origin))
      assert.ok(offset.x * x + offset.z * z < -0.28)
    }
  }
  const brim = hat.parent
  for (let i = 0; i < body.geometry.attributes.position.count; i++) {
    if (body.geometry.attributes.position.getY(i) < 1.8) continue
    body.getVertexPosition(i, pos)
    brim.worldToLocal(body.localToWorld(pos))
    assert.ok(pos.y < 0.295)
  }
})

test('shadow camera covers page corners in portrait, landscape and ultrawide', () => {
  const sun = new T.DirectionalLight()
  const camera = new T.PerspectiveCamera(38, 1, 0.18, 84)
  const track = sunTracker(sun, camera)
  for (const aspect of [0.43, 1, 1.7778, 2.54]) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    const d = 13.3 * Math.max(1, Math.min(1.54, (1.19 / aspect) ** 0.58))
    for (const x of [0, -10.4, 9.9]) {
      camera.position.set(x, 0.72 + 0.74 * d, 3 + 0.673 * d)
      camera.lookAt(x, 0.72, 3)
      camera.updateMatrixWorld()
      track(x === 0)
      sun.updateMatrixWorld()
      sun.target.updateMatrixWorld()
      sun.shadow.updateMatrices(sun)
      for (const u of [-1, 1])
        for (const v of [-1, 1])
          for (const h of [0, 4.6]) {
            const p = new T.Vector3(u, v, 0).unproject(camera).sub(camera.position)
            p.multiplyScalar((h - camera.position.y) / p.y)
              .add(camera.position)
              .project(sun.shadow.camera)
            assert.ok(p.toArray().every((n) => Math.abs(n) < 1))
          }
    }
  }
})

test('all synthesized buffers have faded endpoints and headroom', () => {
  for (const [name, length] of Object.entries(lengths)) {
    const pcm = synthesize(name)
    assert.equal(pcm.length, Math.ceil(length * rate))
    assert.ok(Math.abs(pcm[0]) + Math.abs(pcm.at(-1)) < 0.00001)
    const max = pcm.reduce((n, s) => Math.max(n, Math.abs(s)), 0)
    assert.ok(max > 0.4 && max < 0.93)
  }
  assert.notDeepEqual(synthesize('splash', 1), synthesize('splash', 2))
})

test('crate impacts are silent at rest and audible during a push', () => {
  const hits = [],
    sim = crates(new T.Scene(), (force) => hits.push(force))
  for (let i = 0; i < 90; i++) sim.update(1 / 60, 0, 0)
  assert.equal(hits.length, 0)
  for (let i = 1; i <= 80; i++) sim.update(1 / 60, (-4.55 * i) / 80, (3.64 * i) / 80)
  assert.ok(Math.max(...hits) > 2)
})

test('portal mute persists on refocus and pause overrides portal unmute', () => {
  let audible
  const game = lifecycle((v) => (audible = v))
  game.audio(false)
  game.focus(false)
  game.focus(true)
  assert.equal(audible, false)
  game.pause(true)
  game.audio(true)
  assert.equal(audible, false)
  game.pause(false)
  assert.equal(audible, true)
})
