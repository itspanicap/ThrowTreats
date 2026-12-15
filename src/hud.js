import icons from './hud.webp?inline'
import latin from '@fontsource/montserrat/files/montserrat-latin-800-normal.woff2?inline'
import cyrillic from '@fontsource/montserrat/files/montserrat-cyrillic-800-normal.woff2?inline'
import { smooth } from './mesh.js'

export function hud(limit) {
  document.documentElement.style.setProperty('--icons', 'url(' + icons + ')')
  for (const [font, unicodeRange] of [
    [latin, 'U+0000-024F, U+2000-206F'],
    [cyrillic, 'U+0400-045F, U+0490-0491, U+2116'],
  ]) {
    const face = new FontFace('Montserrat', 'url(' + font + ')', { weight: '800', unicodeRange })
    document.fonts.add(face)
    face.load().catch(console.warn)
  }
  const held = document.getElementById('held'),
    delivered = document.getElementById('delivered')
  function counter(node, text) {
    if (node.textContent === text) return
    node.textContent = text
    node.parentElement.animate?.(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }],
      { duration: 260 },
    )
  }
  return (count, done) => {
    counter(held, count + '/' + limit)
    counter(delivered, String(done))
  }
}

export function greeting(anchor, t, visibility) {
  const label = document.getElementById('greeting')
  const x = ((anchor.x + 1) * innerWidth) / 2,
    y = ((1 - anchor.y) * innerHeight) / 2
  const gap = Math.min(innerWidth, innerHeight) * 0.026 + 14
  // Attenuate at the viewport edges as well as with distance from the player.
  const edge = Math.min(x, innerWidth - x, y - gap, innerHeight + gap - y)
  const progress = visibility * smooth(0, 32, edge)
  label.hidden = Math.abs(anchor.z) > 1 || progress < 0.001
  if (label.hidden) return
  const cx = Math.min(innerWidth - 33, Math.max(33, x))
  const cy = y - gap + Math.sin(t * 1.9) * 1.8 + 6 * (1 - progress)
  // A short overshoot as the balloon opens from its tip.
  const scale = 1 + (progress - 1) ** 2 * (2.4 * progress - 1)
  label.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-100%) scale(${scale})`
}
