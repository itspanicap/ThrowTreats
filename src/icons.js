import sheet from './hud.webp?inline'

// Single transparent raster atlas. Each cell is 192 × 192 px.
const keys = [
  'coin',
  'muscle',
  'map',
  'gift',
  'roll0',
  'roll1',
  'roll2',
  'boot',
  'tool0',
  'tool1',
  'tool2',
  'home',
  'sound',
  'muted',
  'full',
  'close',
]
const sprites = Object.fromEntries(
  keys.map((name, index) => {
    const position = ((index % 4) * 100) / 3 + '% ' + (Math.floor(index / 4) * 100) / 3 + '%'
    return [
      name,
      '<b class="sprite ' + name + '" aria-hidden="true" style="background-position:' + position + '"></b>',
    ]
  }),
)
export function icon(name) {
  return sprites[name]
}
export function icons() {
  document.documentElement.style.setProperty('--sprites', 'url("' + sheet + '")')
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = icon(e.dataset.icon)
  document.getElementById('mute').insertAdjacentHTML('beforeend', icon('muted'))
}
