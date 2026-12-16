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
export const cell = (name) => keys.indexOf(name)
export function icon(name) {
  const i = cell(name)
  return `<b aria-hidden="true" class="sprite ${name}" style="background-position:${((i % 4) * 100) / 3}% ${(Math.floor(i / 4) * 100) / 3}%"></b>`
}
export function icons(sheet) {
  document.documentElement.style.setProperty('--sheet', 'url("' + sheet + '")')
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = icon(e.dataset.icon)
  document.getElementById('mute').insertAdjacentHTML('beforeend', icon('muted'))
}
