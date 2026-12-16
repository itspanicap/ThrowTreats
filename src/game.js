// World units are metres. Distance along the course increases toward -Z.
export const tools = [
  { name: 'Rusty Scoop', rarity: 'Common', color: '#5795b8', price: 0, capacity: 60, width: 1.65, power: 0 },
  { name: 'Candy Plow', rarity: 'Rare', color: '#1671ef', price: 350, capacity: 160, width: 2.35, power: 20 },
  {
    name: 'Aurora Nova',
    rarity: 'Secret',
    color: '#972df6',
    price: 5600,
    capacity: 360,
    width: 3.1,
    power: 95,
  },
]
export const zones = [
  {
    name: 'Vanilla Valley',
    flavor: 'Vanilla',
    start: 8,
    price: 1,
    strength: 0,
    color: 0xe2f7ff,
    stripe: 0x69bfff,
    trim: '#3895d9',
    emoji: '🍦',
  },
  {
    name: 'Berry Bluffs',
    flavor: 'Strawberry',
    start: 36,
    price: 4,
    strength: 55,
    color: 0xff95bd,
    stripe: 0xec3872,
    trim: '#e63575',
    emoji: '🍓',
  },
  {
    name: 'Mint Aurora',
    flavor: 'Mint chip',
    start: 74,
    price: 12,
    strength: 240,
    color: 0x6cffd9,
    stripe: 0x1ca998,
    trim: '#008a92',
    emoji: '🌿',
  },
]
export const end = 120,
  half = 4.5,
  holdTime = 1.15
export const costs = [55, 145, 350, 800, 1750, 3800, 8400, 18000, 35000, 64000]
// Shared transforms for the kiosks, interaction pads and collision boxes.
export const stalls = {
  shop: { x: -8.25, z: -5.4, angle: 0.43 },
  speed: { x: 8.25, z: -5.4, angle: -0.43 },
  sell: { x: 8.94, z: 2.46, angle: -1.0 },
}
function front({ x, z, angle }) {
  return { x: x + 2.68 * Math.sin(angle), z: z + 2.68 * Math.cos(angle), angle, w: 3.65, d: 2.4 }
}
export const sites = {
  shop: front(stalls.shop),
  speed: front(stalls.speed),
  sell: { x: 5.48, z: 3.5, w: 3.75, d: 2.55, angle: 0 },
}
function local(x, z, r) {
  const c = Math.cos(r.angle || 0),
    s = Math.sin(r.angle || 0)
  return { x: (x - r.x) * c - (z - r.z) * s, z: (x - r.x) * s + (z - r.z) * c }
}
export function inside(p, r, pad = 0) {
  const q = local(p.x, p.z, r)
  return Math.abs(q.x) <= r.w / 2 + pad && Math.abs(q.z) <= r.d / 2 + pad
}
const obstacles = [
  ...Object.values(stalls).map((s) => ({ ...s, w: 4.38, d: 2.87 })),
  { x: -8.31, z: 4.26, w: 5.14, d: 3.05 },
  // Keep the player out of the lamps and trees along the chocolate wall.
  ...[-1, 1].flatMap((side) => [
    { x: side * 5.48, z: -7.13, w: 1.28, d: 1.32 },
    { x: side * 11.54, z: -6.36, w: 2.86, d: 2.76 },
    { x: side * 11.86, z: -4.42, w: 1.06, d: 1.22 },
  ]),
  { x: 12.995, z: 6.96, w: 2.66, d: 2.54 },
]
function occupied(x, z) {
  return obstacles.some((o) => inside({ x, z }, o))
}
export const zoneAt = (z) => zones.findLastIndex((b) => -z >= b.start)
export const count = (p) => p.roll.reduce((a, b) => a + b, 0)
export const value = (p) => p.roll.reduce((sum, n, i) => sum + n * zones[i].price, 0)
export const tapPower = (p) => 1 + Math.floor(p.speed / 2)
export const pace = (p) => 5.4 + p.speed * 0.55
export const canEnter = (p, i) => p.strength >= zones[i].strength && p.owned[i]
export const requirement = (i) => zones[i].strength + ' strength + ' + tools[i].name
export const quests = [
  ['Sell your first roll', 'sales', 1, 30],
  ['Reach 25 strength', 'strength', 25, 35],
  ['Grab floating coins', 'coins', 8, 65],
  ['Buy the Candy Plow', 'rare', 1, 100],
  ['Reach Berry Bluffs', 'best', 1, 140],
  ['Sell strawberry scoops', 'berry', 650, 425],
  ['Train speed to Lv. 5', 'speed', 5, 550],
  ['Reach Mint Aurora', 'best', 2, 1150],
  ['Find the summit star', 'stars', 1, 1750],
  ['Sell mint scoops', 'mint', 3500, 3800],
  ['Reach 1,000 strength', 'strength', 1000, 8000],
  ['Sell 100 rolls', 'sales', 100, 25000],
  ['Start a coin rush', 'rushes', 1, 125],
  ['Start 10 coin rushes', 'rushes', 10, 1800],
]
export function profile(data = {}) {
  const p = {
    cash: 0,
    strength: 0,
    speed: 0,
    tool: 0,
    best: 0,
    coins: 0,
    sales: 0,
    stars: 0,
    rushes: 0,
    berry: 0,
    mint: 0,
    order: 0,
    served: 0,
  }
  for (const k in p) if (Number.isSafeInteger(data?.[k]) && data[k] >= 0) p[k] = data[k]
  p.speed = Math.min(costs.length, p.speed)
  p.owned = tools.map((_, i) => !i || data?.owned?.[i] === true)
  p.rare = +p.owned[1]
  if (!p.owned[p.tool]) p.tool = 0
  p.best = Math.min(p.best, zones.length - 1)
  p.claimed = quests.map((_, i) => data?.claimed?.[i] === true)
  p.roll = zones.map((_, i) => (Number.isInteger(data?.roll?.[i]) ? Math.max(0, data.roll[i]) : 0))
  if (count(p) > tools[p.tool].capacity) p.roll.fill(0)
  return p
}
export function buy(p, i) {
  const item = tools[i]
  if (!item || count(p) > item.capacity || (!p.owned[i] && p.cash < item.price)) return false
  if (!p.owned[i]) p.cash -= item.price
  p.owned[i] = true
  p.tool = i
  p.rare = +p.owned[1]
  return true
}
export function train(p) {
  if (!(p.cash >= costs[p.speed])) return false
  p.cash -= costs[p.speed++]
  return true
}
export function claim(p, i) {
  const q = quests[i]
  if (!q || p.claimed[i] || p[q[1]] < q[2]) return false
  p.cash += q[3]
  p.claimed[i] = true
  return true
}
// A full roll can still be improved by pushing into a more valuable flavor.
export function scoop(p, i, n) {
  const space = tools[p.tool].capacity - count(p)
  let added = Math.min(space, n)
  for (let k = 0; k < i && added < n; k++) {
    const swap = Math.min(n - added, p.roll[k])
    p.roll[k] -= swap
    added += swap
  }
  p.roll[i] += added
  return added
}
export function order(p) {
  const i = p.order % 3
  return { i, goal: [120, 240, 540][i], reward: [75, 480, 3200][i] }
}
export function checkout(p) {
  const base = value(p)
  if (!base) return
  const { i, goal, reward } = order(p)
  p.served += p.roll[i]
  const bonus = p.served >= goal ? reward : 0
  if (bonus) {
    p.served = 0
    p.order++
  }
  p.berry += p.roll[1]
  p.mint += p.roll[2]
  p.sales++
  p.cash += base + bonus
  p.roll.fill(0)
  return { base, bonus }
}
export function hold(p, pos, elapsed, dt) {
  return value(p) && inside(pos, sites.sell) ? Math.min(holdTime, elapsed + dt) : 0
}
export function runSpeed(p, z) {
  const i = zoneAt(z)
  if (i < 0) return pace(p)
  const b = zones[i],
    effort = p.strength + tools[p.tool].power
  const load = [18, 125, 495][i] + (-z - b.start) * [0.9, 2, 6][i]
  return pace(p) * Math.min(1.18, 0.48 + (0.72 * (effort + 8)) / load)
}
export function move(p, pos, dx, dz) {
  const clamp = (a, l, h) => Math.min(h, Math.max(l, a))
  const lane = half - 0.42,
    mouth = -zones[0].start + 0.69
  let x = clamp(pos.x + dx, -12.12, 12.12),
    z = clamp(pos.z + dz, -end, 7.26)
  if (pos.z < mouth) x = clamp(x, -lane, lane)
  if (Math.abs(x) > lane) z = Math.max(z, mouth)
  if (z >= mouth) {
    if (occupied(x, pos.z)) x = pos.x
    if (occupied(x, z)) z = pos.z
  }
  for (let i = 1; i < zones.length; i++) {
    if (!canEnter(p, i) && z < -zones[i].start + 2.57) z = -zones[i].start + 2.57
  }
  pos.x = x
  pos.z = z
}

// Local, run-only combo. Returning to town or using the map breaks the chain.
export function coinRun() {
  let chain = 0,
    windowLeft = 0,
    rush = 0
  function update(dt) {
    windowLeft = Math.max(0, windowLeft - dt)
    rush = Math.max(0, rush - dt)
    if (!windowLeft) chain = 0
  }
  function pickup() {
    if (rush) return 2
    windowLeft = 4
    chain++
    if (chain === 5) {
      chain = windowLeft = 0
      rush = 10
      return 2
    }
    return 1
  }
  return {
    update,
    pickup,
    get chain() {
      return chain
    },
    get time() {
      return rush
    },
    get remaining() {
      return windowLeft
    },
  }
}
