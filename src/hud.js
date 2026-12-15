import icons from './hud.webp?inline'
import font from '@fontsource/fredoka/files/fredoka-latin-700-normal.woff2?inline'

export function hud(limit) {
  document.documentElement.style.setProperty('--icons', 'url(' + icons + ')')
  const face = new FontFace('Fredoka', 'url(' + font + ')', { weight: '700' })
  document.fonts.add(face)
  face.load().catch(console.warn)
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

export function greeting(anchor, t) {
  const label = document.getElementById('greeting')
  const x = ((anchor.x + 1) * innerWidth) / 2,
    y = ((1 - anchor.y) * innerHeight) / 2
  const gap = Math.min(innerWidth, innerHeight) * 0.014 + 9
  label.hidden = anchor.z > 1 || anchor.z < -1 || x < 0 || x > innerWidth || y < gap || y > innerHeight + gap
  if (label.hidden) return
  const cx = Math.min(innerWidth - 37, Math.max(37, x))
  label.style.transform =
    'translate3d(' + cx + 'px,' + (y - gap + Math.sin(t * 2.28) * 2.3) + 'px,0) translate(-50%,-100%)'
}
