import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import {
  profile,
  hold,
  holdTime,
  move,
  runSpeed,
  train,
  pace,
  tapPower,
  buy,
  canEnter,
  scoop,
  count,
  value,
  checkout,
  claim,
  sites,
  stalls,
  inside,
  zoneAt,
  tools,
  costs,
  zones,
  coinRun,
  end,
} from '../src/game.js'
import { roll, shovel } from '../src/art.js'

test('new player can afford a speed upgrade with one vanilla roll', () => {
  const p = profile()
  assert.equal(scoop(p, 0, 800), 60)
  assert.equal(value(p), 60)
  assert.equal(train(p), false)
  checkout(p)
  const speed = pace(p)
  assert.equal(train(p), true)
  assert(pace(p) > speed)
  assert.equal(p.cash, 5)
  assert(!buy(p, 1))
})
test('the sell timer resets at rectangle edges, cashes out once and respects order bonuses', () => {
  const p = profile(),
    r = sites.sell
  scoop(p, 0, 60)
  let t = hold(p, r, 0, 1)
  assert(t < holdTime)
  t = hold(p, { x: r.x + r.w / 2 + 0.01, z: r.z }, t, 0.05)
  assert.equal(t, 0)
  assert.equal(p.cash, 0)
  assert.equal(hold(p, r, t, 2), holdTime)
  assert.deepEqual(checkout(p), { base: 60, bonus: 0 })
  assert.equal(hold(p, r, 0, 2), 0)
  assert.equal(checkout(p), undefined)
  scoop(p, 0, 60)
  assert.deepEqual(checkout(p), { base: 60, bonus: 75 })
  assert.equal(p.cash, 195)
  assert.equal(p.sales, 2)
})
test('a full roll trades cheaper flavors first and keeps its value on the way back', () => {
  const p = profile()
  scoop(p, 0, 60)
  assert.equal(scoop(p, 1, 26), 26)
  assert.equal(scoop(p, 2, 45), 45)
  assert.equal(scoop(p, 0, 400), 0)
  assert.deepEqual(p.roll, [0, 15, 45])
  assert.equal(count(p), 60)
  assert.equal(value(p), 600)
  checkout(p)
  assert.equal(p.mint, 45)
  assert.equal(p.berry, 15)
})
test('shovels are individual purchases, re-equipping is free and cannot discard a roll', () => {
  const p = profile({ cash: 5600 })
  assert(buy(p, 2))
  assert(!p.owned[1])
  assert(buy(p, 0) && buy(p, 2))
  assert.equal(p.cash, 0)
  scoop(p, 0, 200)
  assert(!buy(p, 0))
  assert.equal(p.tool, 2)
  assert.equal(count(p), 200)
})
test('side walls, both strength and tool conditions, and the summit block travel', () => {
  const p = profile({ cash: 6000 }),
    pos = { x: 0, z: 0 }
  move(p, pos, 0, -20)
  move(p, pos, 30, 0)
  assert(pos.x < 4.5)
  for (const i of [1, 2]) {
    move(p, pos, 0, -200)
    assert(-pos.z < zones[i].start)
    assert(!canEnter(p, i))
    p.strength = zones[i].strength
    assert(!canEnter(p, i))
    assert(buy(p, i))
    assert(canEnter(p, i))
  }
  move(p, pos, 0, -500)
  assert.equal(pos.z, -end)
})
test('thicker terrain slows movement, tapping and equipment offset the cost', () => {
  const p = profile({ cash: 1e6 })
  assert(runSpeed(p, -8) > runSpeed(p, -24))
  assert(runSpeed(p, -8) > runSpeed(p, -40))
  const slow = runSpeed(p, -55)
  p.strength += 55
  assert(runSpeed(p, -55) > slow)
  const strong = runSpeed(p, -55)
  buy(p, 1)
  assert(runSpeed(p, -55) > strong)
  for (let i = 0; i < costs.length; i++) assert(train(p))
  assert(!train(p))
  assert.equal(tapPower(p), 6)
})
test('coin chains expire, five pickups start rush and the bonus ends after ten seconds', () => {
  const c = coinRun()
  c.pickup()
  c.update(4)
  assert.equal(c.chain, 0)
  for (let i = 0; i < 4; i++) {
    c.update(2)
    assert.equal(c.pickup(), 1)
  }
  assert.equal(c.pickup(), 2)
  assert.equal(c.time, 10)
  c.update(9.99)
  assert.equal(c.pickup(), 2)
  c.update(0.02)
  assert.equal(c.pickup(), 1)
})
test('quest payments, load and equipment survive a save without repeated rewards', () => {
  const p = profile({ cash: 400 })
  assert(!claim(p, 0))
  buy(p, 1)
  scoop(p, 0, 45)
  checkout(p)
  assert(claim(p, 0))
  scoop(p, 1, 80)
  const saved = profile(JSON.parse(JSON.stringify(p)))
  assert.deepEqual(saved, p)
  assert(!claim(saved, 0))
  assert.equal(saved.cash, 125)
  assert.deepEqual(profile({ roll: [Infinity, -5, 400], tool: 40, speed: -1, cash: null }), profile())
})
test('each shovel and roll has finite geometry and a nonempty bounding box', () => {
  const group = new Scene()
  tools.forEach((tool, i) => group.add(shovel(i, tool.width), roll(zones[i])))
  group.traverse((o) => {
    if (!o.isMesh) return
    const g = o.geometry
    g.computeBoundingBox()
    assert(!g.boundingBox.isEmpty())
    for (const a of Object.values(g.attributes)) assert(a.array.every(Number.isFinite))
  })
})

test('the expanded plaza stays open on both sides but keeps the player out of the stands', () => {
  const p = profile()
  for (const sign of [-1, 1]) {
    const pos = { x: 0, z: -0.75 }
    for (let j = 0; j < 62; j++) move(p, pos, sign * 0.18, 0)
    assert(Math.abs(pos.x) > 10)
    move(p, pos, 0, -10)
    assert.equal(zoneAt(pos.z), -1)
  }
  for (const [name, r] of Object.entries(sites)) {
    const pos = { x: r.x, z: r.z },
      target = stalls[name]
    assert(inside(pos, r))
    for (let j = 0; j < 20; j++) move(p, pos, (target.x - pos.x) * 0.12, (target.z - pos.z) * 0.12)
    assert(Math.hypot(target.x - pos.x, target.z - pos.z) > 1.4)
  }
})
test('rotated kiosk pads match their visible corners and the sell pad remains axis-aligned', () => {
  for (const pad of Object.values(sites)) {
    const point = (x, z) => ({
      x: pad.x + x * Math.cos(pad.angle) + z * Math.sin(pad.angle),
      z: pad.z - x * Math.sin(pad.angle) + z * Math.cos(pad.angle),
    })
    assert(inside(point(pad.w / 2 - 0.01, pad.d / 2 - 0.01), pad))
    assert(!inside(point(pad.w / 2 + 0.01, 0), pad))
    assert(!inside(point(0, -pad.d / 2 - 0.01), pad))
  }
  assert.equal(sites.sell.angle, 0)
})
