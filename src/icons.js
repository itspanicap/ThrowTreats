// Draw each symbol in a 64-unit square. Flat colour, one shadow shape and
// rounded joins keep silhouettes legible on small touch controls.
const ink = '#322852',
  white = '#fff',
  none = 'none'
const path = (fill, d, stroke = ink, width = 2.65) =>
  `<path fill="${fill}" stroke="${stroke}" stroke-width="${width}" d="${d}"/>`
const spot = (x, y, r, fill, stroke = none) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>`
const flat = (fill, d) => path(fill, d, none)
const line = (color, d, w = 3) => path(none, d, color, w)
const gleam = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${flat(white, 'M0-7 Q1-1 6 0 Q1 1 0 7 Q-1 1-6 0 Q-1-1 0-7')}</g>`

function roll(base, shade, cream, swirl) {
  return (
    path(base, 'M10 24 32 7C46-2 67 23 56 37L35 56Z') +
    flat(shade, 'M32 43Q40 44 57 28Q58 33 54 38L34 55Z') +
    line(white, 'M21 20 35 10', 3.6) +
    line(swirl, 'M36 20l4 1m6 8 3-3m-3-10 1 2', 3.4) +
    spot(22.4, 40.2, 18.6, base, ink) +
    spot(22.4, 40.2, 14.4, cream) +
    line(swirl, 'M32 46C37 35 25 26 16 33S17 53 25 48C31 44 27 36 21 39Q19 40 21 42', 3.55)
  )
}
function scoop(grip, blade, lip, kind) {
  const wings = kind === 2 ? path('#70ffff', 'M14 39 4 29 4 43 16 52 48 52 60 43 60 29 50 39Z') : ''
  const stripes = kind === 1 ? flat(white, 'M28.7 21 35.3 16V21L28.7 26ZM28.7 31 35.3 26V31L28.7 36Z') : ''
  return (
    `<g transform="rotate(33 32 32)">` +
    wings +
    path(grip, 'M28 13H36V39H28Z') +
    stripes +
    path(blade, 'M22 4Q18 4 19 9Q20 19 32 20Q44 19 45 9Q46 4 42 4Z') +
    flat(white, 'M25 9H39Q38 15 32 15Q26 15 25 9') +
    path(blade, 'M16 33H48Q52 33 52 38L54 53Q53 58 48 58H16Q11 58 10 53L12 38Q12 33 16 33Z') +
    path(lip, 'M10 50Q32 53 54 50V54Q54 59 50 59H14Q10 59 10 54Z', ink, 2.2) +
    line(lip, 'M20 38 19 45M44 38 45 45', 3.6) +
    (kind === 2
      ? path('#fff049', 'M32 32 35 38 42 39 37 44 38 50 32 47 26 50 27 44 22 39 29 38Z', ink, 1.9)
      : line(lip, 'M32 38V46', 3.6)) +
    gleam(16, 34, 0.83) +
    '</g>'
  )
}
const speaker =
  path(white, 'M6 24Q6 21 10 21H17L32 9Q36 6 36 11V53Q36 58 32 55L17 43H10Q6 43 6 40Z') +
  flat('#a9e1ff', 'M8 35H18L34 44V54L18 41H10Q8 41 8 39Z') +
  line('#4481b6', 'M18 23V40', 2)
const glyphs = {
  coin:
    spot(32, 33, 27, '#ff9820', ink) +
    spot(32, 30, 24, '#ffdc28') +
    spot(32, 31, 18.9, '#ffaf0e', '#ff8811') +
    path('#fff76b', 'M32 14 37 25 48 27 40 35 42 46 32 41 22 46 24 35 16 27 27 25Z', '#e5790a', 2) +
    line('#fffdd5', 'M13 21Q17 12 26 10', 3.8) +
    gleam(48, 13),
  muscle:
    path(
      '#ffbc54',
      'M5 43Q6 29 16 13Q18 10 23 9L33 8Q36 8 38 12L40 20Q41 24 36 25H27L24 22Q21 27 22 35Q29 27 39 33Q46 22 55 29Q62 35 58 46Q53 57 31 57Q15 57 8 52Q4 49 5 43Z',
    ) +
    flat('#f17b35', 'M7 43Q14 51 27 51Q52 52 58 37Q59 56 31 55Q9 55 7 48Z') +
    line('#bd522b', 'M17 40Q24 28 37 34M24 22 27 16 33 15M39 33 41 38', 2.5) +
    line('#fff2a9', 'M12 31 18 18M45 31Q49 27 53 31', 3.9),
  map:
    path('#ffe59b', 'M4 53 10 14 25 8 40 14 55 8 61 49 43 57 24 51 7 57Q4 58 4 53Z') +
    flat('#67da88', 'M9 47 13 22 26 19 40 26 53 18 57 46 43 52 25 46Z') +
    line('#e39b40', 'M25 10 24 48M40 17 43 54', 2.2) +
    line(white, 'M12 39Q15 31 21 37T38 34', 4) +
    path('#ff4754', 'M42 39Q27 25 27 17A15 15 0 1 1 57 17Q57 25 42 39Z') +
    spot(42, 17, 6.5, white) +
    gleam(16, 19),
  gift:
    path('#ff345e', 'M9 26H55V54Q55 59 50 59H14Q9 59 9 54Z') +
    flat('#c52b67', 'M11 30H53V38H11Z') +
    path('#ffce2e', 'M32 21C10 26 4 12 14 6Q26 0 32 21C38 0 54 3 54 12Q54 23 32 21Z') +
    flat('#ff8050', 'M25 18Q14 17 16 12Q19 9 25 18M39 18Q48 9 48 14Q48 18 39 18') +
    path('#ff5d79', 'M8 20H56Q60 20 60 24V30Q60 33 56 33H8Q4 33 4 30V24Q4 20 8 20Z') +
    path('#ffe03e', 'M26 20H38V59H26Z', ink, 2.2) +
    line('#fff493', 'M30 24V52', 2.8) +
    gleam(16, 43, 0.94),
  roll0: roll('#95daff', '#439ce5', '#fffce9', '#3fa3ee'),
  roll1: roll('#ff89bc', '#e04888', '#ffefe4', '#fd4488'),
  roll2: roll('#63f6c3', '#189e9e', '#ddfff1', '#05998e'),
  boot:
    path('#37afff', 'M17 9H36V25L46 33Q55 33 59 42V51H17Q10 50 11 43Z') +
    path('#ffce33', 'M9 45Q35 51 60 44V52Q59 56 54 56H14Q9 56 9 51Z') +
    path('#fff', 'M14 7H37Q42 7 42 12V16Q42 20 37 20H14Q10 20 10 16V11Q10 7 14 7Z') +
    line(white, 'M29 29 36 26M35 35 42 32', 3.7) +
    path('#ffe24c', 'M4 24 25 30 17 38 4 33 13 32Z', ink, 2),
  tool0: scoop('#cb7736', '#92abc8', '#e8f5ff', 0),
  tool1: scoop('#ef294f', '#ff395b', '#fff1cf', 1),
  tool2: scoop('#42ecff', '#a65aff', '#66fff9', 2),
  home:
    path('#de8043', 'M10 24H54V56H10Z') +
    path('#fd5263', 'M3 28 32 6 61 28 56 36 32 19 8 36Z') +
    path(white, 'M3 24 29 5Q32 3 35 5L61 24Q63 32 56 31L32 14 8 31Q1 32 3 24Z') +
    path('#64dce8', 'M24 55V40A8 8 0 1 1 40 40V55Z') +
    spot(35, 46, 1.8, ink) +
    line(white, 'M7 57H57', 5),
  sound:
    speaker +
    line(ink, 'M44 23Q52 32 44 41M51 13Q66 32 51 51', 7) +
    line(white, 'M44 23Q52 32 44 41M51 13Q66 32 51 51', 4),
  muted: speaker + line(ink, 'M43 24 58 40M43 40 58 24', 10) + line('#ff595c', 'M43 24 58 40M43 40 58 24', 5),
  full:
    line(ink, 'M11 24V11H24M40 11H53V24M53 40V53H40M24 53H11V40', 11) +
    line(white, 'M11 24V11H24M40 11H53V24M53 40V53H40M24 53H11V40', 7),
  close: line(ink, 'M14 14 50 50M14 50 50 14', 14) + line(white, 'M14 14 50 50M14 50 50 14', 9),
}
const sprites = Object.fromEntries(
  Object.entries(glyphs).map(([key, content]) => [
    key,
    `<svg class="sprite ${key}" aria-hidden="true" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`,
  ]),
)
export function icon(name) {
  return sprites[name]
}
export function icons() {
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = icon(e.dataset.icon)
  document.getElementById('mute').insertAdjacentHTML('beforeend', icon('muted'))
}
