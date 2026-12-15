import * as T from 'three'
import { batchDisks, clock, vec, disk, cos, sin, smooth } from './mesh.js'
import { ground, pond, swimmer } from './ground.js'
import { createHero } from './hero.js'
import { decorate, trees } from './scenery.js'
import { pad, packages, delivery } from './gifts.js'
import { effects } from './effects.js'
import { controls } from './controls.js'
import { platform } from './platform.js'

const sdk = platform()
const canvas = document.querySelector('canvas')
const renderer = new T.WebGLRenderer({
  canvas,
  alpha: false,
  antialias: true,
  powerPreference: 'high-performance',
})
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
const scene = new T.Scene()
scene.background = new T.Color(0xadd771)
const camera = new T.PerspectiveCamera(38, 1, 0.18, 84)
const sun = new T.DirectionalLight(0xffedbd, 2.46)
sun.position.set(-6, 10, 4)
sun.castShadow = true
sun.shadow.mapSize.set(1024, 1024)
Object.assign(sun.shadow.camera, { left: -11, right: 11, bottom: -11, top: 11, near: 0.1, far: 36 })
sun.shadow.normalBias = 0.021
sun.shadow.bias = -0.00022
sun.shadow.radius = 2.16
scene.add(
  sun,
  sun.target,
  new T.HemisphereLight(0xffedf9, 0xff94be, 1.92),
  new T.DirectionalLight(0xeac5ff, 0.59),
  ground(),
)
const grow = decorate(scene)
const hero = createHero()
scene.add(hero.body)
const shadow = disk(scene, 0, 0.011, 0, 0.69, 0.482, 0.55)
const gifts = packages(scene),
  stack = [],
  fx = effects(scene),
  animatePad = pad(scene),
  input = controls(canvas)
const updateDisks = batchDisks(scene, shadow)
const { damp, clamp } = T.MathUtils
let distance,
  pixelBudget = 2450000
function resize() {
  const w = innerWidth,
    h = innerHeight
  camera.aspect = w / h
  distance = 13.3 * Math.max(1, Math.min(1.54, (1.19 / camera.aspect) ** 0.58))
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(pixelBudget / (w * h))))
  renderer.setSize(w, h, false)
}
resize()
addEventListener('resize', resize)
let x = 0,
  z = 0,
  yaw = -0.47,
  vx = 0,
  vz = 0,
  camX = 0,
  camZ = 0,
  t = 0,
  stepIndex = 0,
  rippleTimer = 0,
  done = 0
const target = vec(),
  pivot = vec(),
  start = vec()
function frame(dt) {
  t += dt
  clock.value = t
  const [dx, dz] = input(),
    wet = pond(x, z),
    swim = swimmer(x, z)
  if (dx || dz) sdk.playing()
  const maxSpeed = 4.56 - swim * 1.93
  vx = damp(vx, maxSpeed * dx, 16, dt)
  vz = damp(vz, maxSpeed * dz, 16, dt)
  x = clamp(x + vx * dt, -11, 11)
  z = clamp(z + vz * dt, -10, 10)
  for (const [tx, tz, s] of trees) {
    const d = Math.hypot(tx - x, tz - z)
    if (d < 0.52 * s + 0.24) {
      const k = (0.52 * s + 0.24) / Math.max(0.001, d)
      x = tx + (x - tx) * k
      z = tz + (z - tz) * k
    }
  }
  const speed = Math.min(1, Math.hypot(vx, vz) / maxSpeed)
  if (speed > 0.08) {
    const diff = Math.atan2(vx, vz) - yaw
    yaw += Math.atan2(sin(diff), cos(diff)) * (1 - Math.exp(-dt * 17))
  }
  const padDist = Math.hypot(x - delivery.x, z - delivery.z)
  const y =
    0.157 * (1 - smooth(0.23, 0.8, padDist)) +
    0.178 * (1 - smooth(1, 1.45, padDist)) -
    0.23 * (1 - smooth(0.77, 1, wet)) -
    0.76 * swim
  hero.body.position.set(x, y, z)
  hero.body.rotation.y = yaw
  shadow.position.set(x, Math.max(0.012, y + 0.014), z)
  shadow.visible = wet >= 0.98
  const pose = hero.animate(t, dt, speed, stack.length > 0, swim)
  if (speed > 0.25 && Math.floor(pose.step / Math.PI) !== stepIndex) {
    stepIndex = Math.floor(pose.step / Math.PI)
    const side = stepIndex % 2 ? 0.164 : -0.164
    fx.footstep(x + side * cos(yaw) - 0.18 * sin(yaw), z - side * sin(yaw) - 0.18 * cos(yaw), wet < 1)
  }
  rippleTimer -= dt
  if (wet < 0.97 && rippleTimer < 0) {
    fx.ripple(x, z)
    rippleTimer = 1.01
  }
  for (const b of gifts) {
    b.timer += dt
    const m = b.mesh,
      d = Math.hypot(x - b.x, z - b.z)
    if (b.state === 'cooldown' && b.timer > 4 && d > 1.58) {
      b.state = 'free'
      b.timer = 0
    }
    b.shadow.visible = b.aura.visible = m.visible = b.state === 'free'
    if (b.state === 'free') {
      m.scale.setScalar(smooth(0, 0.32, b.timer + 0.001))
      m.position.set(b.x, 0.14 + 0.048 * sin(t * 2.77 + b.phase), b.z)
      m.rotation.set(0, ((b.phase % 1) - 0.5) * 1.04 + 0.098 * sin(t * 1.5 + b.phase), 0)
      if (d < 1.04 && stack.length < 5 && padDist > delivery.r) {
        b.state = 'held'
        b.timer = 0
        stack.push(b)
        b.from = m.position.clone()
        b.shadow.visible = b.aura.visible = false
        fx.burst(b.x, 0.71, b.z)
      }
    } else if (b.state === 'sending') {
      m.visible = true
      const f = Math.min(1, b.timer / 0.45)
      target.set(delivery.x, 0.45, delivery.z)
      m.position.lerpVectors(b.from, target, f)
      m.position.y += sin(Math.PI * f) * 1.1
      m.scale.setScalar(0.86 * (1 - f * f))
      m.rotation.y += dt * 8
      if (f === 1) {
        b.state = 'cooldown'
        b.timer = 0
        m.visible = false
        fx.burst(delivery.x, 0.43, delivery.z, true)
        done++
      }
    }
  }
  stack.forEach((b, i) => {
    const m = b.mesh
    m.visible = true
    const wave = (0.018 + i * i * 0.009) * sin(t * 4.1 - i * 0.48) + pose.wave * i * 0.017
    const f = smooth(0, 0.255, b.timer)
    target.set(
      x + (0.648 + 0.047 * i) * sin(yaw) + wave * cos(yaw),
      y + 1.012 + pose.lift + i * 0.598 + 0.096 * swim,
      z + (0.648 + 0.047 * i) * cos(yaw) - wave * sin(yaw),
    )
    m.position.lerpVectors(b.from, target, f)
    m.position.y += sin(Math.PI * f) * 0.27
    m.rotation.set(0.015 * pose.wave, yaw, -wave * 0.45, 'YXZ')
    m.scale.setScalar(0.86)
  })
  if (stack.length && padDist < delivery.r) {
    for (const b of stack) {
      b.state = 'sending'
      b.timer = 0
      b.from = b.mesh.position.clone()
    }
    stack.length = 0
  }
  grow(x, z, dt)
  animatePad(t, stack.length)
  updateDisks()
  fx.update(t, dt, gifts)
  camX = damp(camX, x + 0.114 * vx, 7.4, dt)
  camZ = damp(camZ, z + 0.114 * vz, 7.4, dt)
  pivot.set(camX, 0.72, camZ)
  camera.position.set(camX, 0.72 + distance * 0.74, camZ + distance * 0.673)
  camera.lookAt(pivot)
  sun.target.position.set(Math.round(camX * 32) / 32, 0, Math.round(camZ * 32) / 32)
  sun.position.copy(sun.target.position).add(start.set(-7, 11, 4))
  renderer.render(scene, camera)
}
let prev = performance.now(),
  samples = 0,
  elapsed = 0
function loop(now) {
  const dt = Math.max(0, Math.min(0.06, (now - prev) * 0.001))
  prev = now
  if (!document.hidden && !sdk.suspended) {
    frame(dt)
    // Step down only after sustained slow frames. Don't penalize tab switches.
    if (dt > 0 && t > 2) {
      elapsed += dt
      if (++samples === 80) {
        if (elapsed > 2.45 && canvas.width * canvas.height > 680000) {
          pixelBudget = Math.max(640000, Math.floor(canvas.width * canvas.height * 0.72))
          resize()
        }
        samples = elapsed = 0
      }
    }
  }
  requestAnimationFrame(loop)
}
gifts.forEach((b) => (b.timer = 1))
frame(0)
sdk.ready()
requestAnimationFrame(loop)
if (import.meta.env.DEV)
  window.debugGame = {
    scene,
    renderer,
    camera,
    hero,
    gifts,
    stack,
    frame,
    stats: () => ({ x, z, yaw, swim: swimmer(x, z), done, ...renderer.info.render }),
  }
