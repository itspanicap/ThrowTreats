import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Art, red } from '../src/art.js'
import { zones, move, profile } from '../src/game.js'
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
