import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Art, red } from '../src/art.js'
import { Scene } from 'three'
import { buildChalet } from '../src/chalet.js'
import { powder } from '../src/powder.js'
import { icon, cell } from '../src/icons.js'
import { zones, move, profile, stalls } from '../src/game.js'
import { chocolate, stripedPillar, vignette, wreath } from '../src/winter.js'

function checkMesh(art) {
  const g = art.geometry()
  const vertices = g.attributes.position.count
  assert.ok(vertices > 0 && g.index.count > 0)
  assert.ok(g.index.array.every((index) => index < vertices))
  for (const attr of Object.values(g.attributes)) {
    assert.equal(attr.count, vertices)
    assert.ok(attr.array.every(Number.isFinite))
  }
  g.dispose()
}

test('both sides of every ice cream valley have valid decoration meshes', () => {
  zones.forEach(({ color }, i) => {
    for (const side of [-1, 1])
      for (let k = 0; k < 8; k++) {
        const art = new Art()
        vignette(art, side, -10, i, k, color)
        checkMesh(art)
      }
  })
})

test('chocolate walls, cornices and striped entrance share a valid mesh', () => {
  const art = new Art()
  for (let k = 0; k < 4; k++) chocolate(art, 7, -2 * k, 2, 3, Math.PI / 2, k)
  stripedPillar(art, 4, -8, red)
  wreath(art, 0, 4, -8, 1)
  checkMesh(art)
})

test('plaza lanterns and trees block movement while the valley entrance stays open', () => {
  const p = profile()
  for (const side of [-1, 1]) {
    for (const x of [5.48, 11.54]) {
      const pos = { x: side * x, z: -3 }
      for (let i = 0; i < 40; i++) move(p, pos, 0, -0.15)
      assert.ok(pos.z > -6.5)
    }
    const pos = { x: 4 * side, z: -3 }
    for (let i = 0; i < 40; i++) move(p, pos, 0, -0.15)
    assert.ok(pos.z < -zones[0].start)
  }
})

test('all chalet models have valid geometry and light positions', () => {
  for (const type of Object.keys(stalls)) {
    const { a, lights } = buildChalet(type)
    checkMesh(a)
    assert.ok(lights.length > 0)
    for (const point of lights) {
      assert.equal(point.length, 5)
      assert.ok(point.every(Number.isFinite))
    }
  }
})

test('drifts skirt the walking surface and old footsteps are recycled', () => {
  const scene = new Scene()
  const stamp = powder(scene)
  const ground = scene.children.find((m) => !m.isInstancedMesh)
  const { position } = ground.geometry.attributes
  let high = 0
  for (let i = 0; i < position.count; i++) {
    high = Math.max(high, position.getY(i))
    if (Math.abs(position.getX(i)) < 10 && Math.abs(position.getZ(i)) < 6.41)
      assert.ok(Math.abs(position.getY(i)) < 0.025)
  }
  assert.ok(high > 0.3)
  const prints = scene.children.find((m) => m.isInstancedMesh)
  for (let step = 0; step < 120; step++) stamp(0, 1, 0, step, step)
  assert.equal(prints.count, prints.instanceMatrix.count)
  assert.ok(prints.geometry.attributes.born.array.every((t) => t >= 120 - prints.count))
  assert.ok(prints.instanceMatrix.array.every(Number.isFinite))
})

test('all HUD actions, tools and flavours have distinct raster sprite cells', () => {
  const names = ['coin', 'muscle', 'map', 'gift', 'boot', 'home', 'sound', 'muted', 'full', 'close']
  for (let i = 0; i < 3; i++) names.push('roll' + i, 'tool' + i)
  const symbols = names.map(icon)
  assert.equal(new Set(symbols).size, names.length)
  assert.deepEqual(
    names.map(cell).sort((a, b) => a - b),
    Array.from({ length: 16 }, (_, i) => i),
  )
  for (const symbol of symbols) assert.match(symbol, /background-position:/)
})
