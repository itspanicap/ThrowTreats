import * as T from 'three'
import binary from './body.bin?url&inline'
import { sound } from './sound.js'
import { sunTracker } from './shadows.js'
import { clock, vec, disk, cos, sin } from './mesh.js'
import { createHero } from './hero.js'
import { effects } from './effects.js'
import { controls } from './controls.js'
import { platform } from './platform.js'
import { setupDisplay, viewport } from './display.js'
import { hud } from './hud.js'
import { world } from './world.js'
import { Art, shovel, roll, navy, red } from './art.js'
import {
  coinRun,
  tools,
  zones,
  profile,
  move,
  runSpeed,
  count,
  value,
  zoneAt,
  tapPower,
  hold,
  holdTime,
  checkout,
  inside,
  sites,
} from './game.js'

setupDisplay()
const canvas = document.querySelector('canvas'),
  audio = sound(canvas),
  sdk = platform(audio.enable)
const renderer = new T.WebGLRenderer({
  canvas,
  alpha: false,
  antialias: true,
  powerPreference: 'high-performance',
})
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(39, 1, 0.18, 63)
scene.background = new T.Color(0xb3b8ed)
scene.fog = new T.Fog(0xbcc4f4, 21, 44)
const sun = new T.DirectionalLight(0xffdbad, 1.29)
sun.castShadow = true
sun.shadow.mapSize.set(1024, 1024)
sun.shadow.normalBias = 0.021
sun.shadow.bias = -0.00022
sun.shadow.radius = 3.45
const trackSun = sunTracker(sun, camera)
scene.add(
  sun,
  sun.target,
  new T.HemisphereLight(0xa9caff, 0xffb5bc, 1.64),
  new T.DirectionalLight(0xabaaff, 0.38),
)
const rimLight = new T.DirectionalLight(0xffc193, 0.88)
rimLight.position.set(3, 1.6, -6)
scene.add(rimLight)
const key = 'snow-roll-simulator.v1'
let p,
  dirty = false
try {
  p = profile(JSON.parse(localStorage.getItem(key)))
} catch {
  p = profile()
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(p))
    dirty = false
  } catch {
    dirty = false
  }
}
addEventListener('pagehide', save)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save()
})
setInterval(() => {
  if (dirty) save()
}, 2200)
const combo = coinRun()
const ui = hud(p, canvas, {
  travel,
  tap,
  success() {
    audio.unlock()
    audio.land(true)
    save()
  },
})
const map = world(scene)
const bytes = Uint8Array.from(atob(binary.split(',')[1]), (s) => s.charCodeAt(0)).buffer
const hero = createHero(bytes),
  body = hero.body
scene.add(body)
const face = new Art()
for (const d of [-1, 1]) {
  face.ball(d * 0.135, 0.217, 0.445, 0.046, navy, 0.069, 0.039)
  face.ball(d * 0.135 - 0.008, 0.239, 0.481, 0.014, 0xffffff)
  face.ball(d * 0.225, 0.156, 0.403, 0.06, 0xff6961, 0.027, 0.018)
}
face.sweep(
  [
    [-0.073, 0.148, 0.435, 0.014],
    [0, 0.114, 0.436, 0.016],
    [0.073, 0.148, 0.435, 0.014],
  ],
  7,
  navy,
)
face.attach(body.skeleton.bones[2])
// Snow cuffs sit on the foot joints to retain the soft silhouette when running.
for (const id of [7, 12]) {
  const boot = new Art()
  boot.ball(0, -0.055, 0.065, 0.151, 0x803d28, 0.093, 0.227, 12)
  boot.post(0, 0.052, 0, 0.151, 0.088, 0xfff5e0, 0.149, 14)
  boot.attach(body.skeleton.bones[id])
}
const scarf = new Art()
scarf.profile(
  [
    [0.29, 0.29, 0.281],
    [0.32, 0.375, 0.35],
    [0.462, 0.364, 0.334],
    [0.478, 0.28, 0.259],
  ],
  22,
  red,
)
scarf.box(-0.19, 0.178, -0.29, 0.185, 0.47, 0.107, red, 0.042, -0.14, 0, -0.28)
scarf.box(-0.232, 0.033, -0.323, 0.19, 0.069, 0.113, 0xffefce, 0.016, -0.14, 0, -0.28)
scarf.attach(body.skeleton.bones[1])
const shovels = tools.map((b, i) => shovel(i, b.width)),
  rolls = zones.map(roll)
body.add(...shovels, ...rolls)
const shadow = disk(scene, 0, 0.014, 0, 0.79, 0.561, 0.64, 0x282054)
const rollShadow = disk(body, 0, 0.019, 1.99, 1.4, 0.88, 0.45, 0x3a266b)
const fx = effects(scene),
  input = controls(canvas, tap)
const { damp, clamp } = T.MathUtils
const pos = { x: 0, z: 0.16 }
let yaw = -0.48,
  camX = 0,
  camZ = 0,
  vx = 0,
  vz = 0,
  t = 0,
  step = 0,
  elapsed = 0,
  lastShop = '',
  kick = 0,
  spin = 0,
  radius = 0,
  stepSound = 0
let unloading = 0
let distance,
  lastZoom,
  resized = true,
  pixelBudget = 2450000
function resize() {
  const { width: w, height: h } = viewport()
  camera.aspect = w / h
  distance = 22.25 * Math.max(1, Math.min(1.54, (1.72 / camera.aspect) ** 0.84))
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(pixelBudget / (w * h))))
  renderer.setSize(w, h, false)
  resized = true
}
resize()
addEventListener('resize', resize)
function tap(e) {
  if (ui.open || sdk.suspended) return
  sdk.playing()
  audio.unlock()
  const n = tapPower(p)
  p.strength += n
  dirty = true
  kick = 1
  audio.pickup(1 + (p.strength % 3))
  const r = viewport()
  const x = e ? (r.rotated ? e.clientY : e.clientX) : r.width * 0.53
  const y = e ? (r.rotated ? r.height - e.clientX : e.clientY) : r.height * 0.47
  ui.popup('+' + n, 'muscle', clamp(x, 57, r.width - 57) + 'px', clamp(y, 95, r.height - 30) + 'px')
}
function travel(i) {
  if (i >= 0 && i > p.best) return
  audio.unlock()
  audio.send()
  combo.update(10)
  pos.x = i === -2 ? sites.sell.x - sites.sell.w / 2 - 1.04 : 0
  pos.z = i === -2 ? sites.sell.z : i === -1 ? 0 : -zones[i].start - 2.45
  yaw = i === -2 ? -0.64 : Math.PI
  vx = vz = elapsed = 0
  camX = pos.x
  camZ = pos.z
  canvas.dispatchEvent(new Event('suspendinput'))
  fx.burst(pos.x, 1, pos.z, true)
}
function collect(c) {
  const wasActive = combo.time > 0
  const n = c.summit ? 1500 : [5, 18, 60][zoneAt(c.z)] * combo.pickup()
  if (!wasActive && combo.time) {
    p.rushes++
    ui.toast('Coin rush! Double coins + speed')
    audio.land(true)
  }
  p.cash += n
  dirty = true
  if (c.summit) {
    p.stars++
    ui.toast('Summit star! +1,500 coins')
    audio.land(true)
  } else {
    p.coins++
    audio.pickup(4)
    ui.popup('+' + n, 'coin')
  }
  fx.burst(c.x, 1, c.z, c.summit)
}
function frame(dt) {
  t += dt
  clock.value = t
  combo.update(pos.z > -zones[0].start + 1 ? 10 : dt)
  const [dx, dz] = input(),
    max = runSpeed(p, pos.z) * (combo.time ? 1.25 : 1)
  if (dx || dz) sdk.playing()
  vx = damp(vx, max * dx, 17, dt)
  vz = damp(vz, max * dz, 17, dt)
  const { x: ox, z: oz } = pos
  move(p, pos, vx * dt, vz * dt)
  const { x, z } = pos,
    i = zoneAt(z)
  const dist = Math.hypot(x - ox, z - oz),
    speed = dt ? Math.min(1, dist / (dt * max)) : 0
  const prevYaw = yaw
  if (speed > 0.06) {
    const diff = Math.atan2(vx, vz) - yaw
    yaw += Math.atan2(sin(diff), cos(diff)) * (1 - Math.exp(-dt * 18))
  }
  if (i > p.best) {
    p.best = i
    save()
    audio.land(true)
    fx.burst(x, 1, z, true)
  }
  const shop = inside(pos, sites.shop) ? 'shop' : inside(pos, sites.speed) ? 'speed' : ''
  if (shop && shop !== lastShop) {
    ui.show(shop)
    vx = vz = 0
    elapsed = 0
  }
  lastShop = shop
  if (speed > 0.07 && i >= 0) {
    const old = count(p)
    if (map.road.cut(p, x, z, yaw, t)) {
      dirty = true
      if (count(p) === tools[p.tool].capacity && old < count(p)) {
        audio.land(true)
        fx.burst(x, 1, z, true)
      } else if (t > stepSound) {
        audio.pickup(1 + Math.floor((count(p) / tools[p.tool].capacity) * 4))
        stepSound = t + 0.51
      }
      fx.footstep(x + sin(yaw) * 1.3, z + cos(yaw) * 1.3, false)
    }
  }
  elapsed = hold(p, pos, elapsed, dt)
  if (elapsed >= holdTime) {
    radius = 0
    const sale = checkout(p)
    elapsed = 0
    save()
    audio.land(true)
    fx.burst(x, 1, z, true)
    ui.toast('Sold! +' + sale.base + (sale.bonus ? '  +' + sale.bonus + ' order bonus' : ' coins'))
    map.road.update(t, true)
  }
  map.update(p, pos, t, dt, collect)
  const h = i >= 0 ? 0.074 : shop || inside(pos, sites.sell) ? 0.14 : 0
  body.position.set(x, h + kick * 0.091, z)
  body.rotation.y = yaw
  shadow.position.set(x, i >= 0 ? 0.294 : h + 0.018, z)
  const pose = hero.animate(t, dt, speed, true, 0, (yaw - prevYaw) / Math.max(0.001, dt), vx, vz)
  body.skeleton.bones[2].rotation.x -= 0.217 * (1 - speed)
  kick = damp(kick, 0, 11, dt)
  if (speed > 0.2 && Math.floor(pose.step / Math.PI) !== step) {
    step = Math.floor(pose.step / Math.PI)
    audio.foot('grass', speed, step % 2 ? 0.16 : -0.16)
    fx.footstep(x, z, false)
    if (!h) map.footprint(x, z, yaw, step, t)
  }
  const b = tools[p.tool]
  unloading = damp(unloading, elapsed / holdTime, 13, dt)
  const facingWall = i < 0 && x > 5 && z > 1 ? Math.max(0, sin(yaw)) * clamp((x - 5) / 3, 0, 1) : 0
  const stretch = 1 - 0.35 * facingWall
  shovels.forEach((m, k) => {
    m.visible = k === p.tool
    m.position.y = pose.lift * 0.57
    m.rotation.x = -kick * 0.145 - 0.21 * unloading
    m.scale.z = stretch
  })
  radius = damp(radius, count(p) ? 0.21 + 0.89 * Math.sqrt(count(p) / b.capacity) : 0, 14, dt)
  spin += dist / Math.max(0.23, radius)
  const flavor = p.roll.findLastIndex((n) => n > 0)
  rolls.forEach((m, j) => {
    m.visible = j === flavor
    if (!m.visible) return
    m.position.set(0, 0.137 + radius + 0.48 * unloading, (1.51 + radius * 0.82) * stretch)
    m.scale.set(b.width * 0.49, radius, radius).multiplyScalar(1 - 0.78 * unloading)
    m.rotation.x = spin
    rollShadow.position.set(0, i >= 0 ? 0.219 : 0.022, m.position.z)
    rollShadow.scale.set(b.width * 0.83, 1, radius * 1.64)
  })
  rollShadow.visible = flavor >= 0
  ui.update(pos, elapsed, combo)
  fx.update(t, dt, map.pickups)
  const side = clamp((1.5 - camera.aspect) * 0.8, 0.32, 1)
  camX = damp(camX, x * side + vx * 0.05, 7, dt)
  camZ = damp(camZ, Math.min(z, 5.8) + vz * 0.09, 8, dt)
  render()
}
const pivot = vec()
function render() {
  pivot.set(camX, 0.68, camZ - 1.46)
  const zoom = distance * (1 - 0.17 * T.MathUtils.smoothstep(-camZ, 2, 12))
  if (zoom !== lastZoom) {
    resized = true
    lastZoom = zoom
    scene.fog.near = zoom + 4
    scene.fog.far = zoom + 21
  }
  camera.position.set(camX, 0.68 + zoom * 0.606, pivot.z + zoom * 0.795)
  camera.lookAt(pivot)
  trackSun(resized)
  resized = false
  renderer.render(scene, camera)
}
let prev = performance.now(),
  samples = 0,
  elapsedFrames = 0
function loop(now) {
  const dt = clamp((now - prev) / 1000, 0, 0.08)
  prev = now
  if (!document.hidden && !sdk.suspended) {
    if (ui.open) {
      elapsed = 0
      if (resized) render()
    } else {
      frame(dt)
      if (dt > 0 && t > 2) {
        elapsedFrames += dt
        if (++samples === 80) {
          if (elapsedFrames > 2.45 && canvas.width * canvas.height > 680000) {
            pixelBudget = Math.max(640000, Math.floor(canvas.width * canvas.height * 0.72))
            resize()
          }
          samples = elapsedFrames = 0
        }
      }
    }
  }
  requestAnimationFrame(loop)
}
frame(0)
sdk.ready()
requestAnimationFrame(loop)
if (import.meta.env.DEV)
  window.debugGame = {
    scene,
    renderer,
    camera,
    hero,
    p,
    pos,
    frame,
    travel,
    ui,
    stats: () => ({ x: pos.x, z: pos.z, yaw, value: value(p), ...renderer.info.render }),
  }
