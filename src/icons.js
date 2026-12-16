const gold = 'url(#gold)',
  blue = 'url(#blue)',
  orange = 'url(#orange)',
  white = 'url(#ice)'
const paths = {
  coin: `<ellipse cx="32" cy="34" rx="27" ry="27" fill="#ef7306"/><circle cx="32" cy="30" r="26.5" fill="${gold}"/><circle cx="32" cy="30" r="19.5" fill="#ff950a" stroke="#c66506" stroke-width="2"/><path d="M32 13 37 23 48 25 40 33 42 44 32 39 22 44 24 33 16 25 27 23Z" stroke="#dd6400" stroke-width="1.8" fill="${gold}"/><path d="M12 21Q16 12 26 9" stroke="white" fill="none"/>`,
  muscle: `<path fill="${orange}" d="M10 27 18 10Q20 7 24 7L36 6Q40 6 41 10L44 18Q45 23 40 24L31 25 27 20 22 22 24 37Q32 24 46 29 59 31 60 45L55 54 38 58Q27 60 14 54L5 45Z"/><path d="M24 37Q28 45 22 48M30 24 33 18M36 48Q42 41 52 44" stroke-width="3" fill="none"/><path d="M14 28 20 14 24 12M34 35Q40 31 46 34" stroke="#fff6c4" fill="none"/>`,
  boot: `<path d="M8 19 24 24 30 13 43 19 39 34Q57 39 60 48L57 55H13L4 47 13 29Z" fill="${blue}"/><path fill="#fff" d="M5 42Q13 48 23 48H60V55L55 58H17L4 52Z"/><path d="M36 30 42 32M32 36 39 39" stroke="white"/><path d="M3 11 29 21 23 30 9 30 16 24 5 21Z" fill="${gold}"/>`,
  gift: `<path d="M30 22C-11 10 25-11 31 17 38-10 76 10 34 22Z" fill="${gold}"/><rect x="9" y="24" width="46" height="34" rx="4" fill="#ff325d"/><rect x="5" y="18" width="54" height="14" rx="4" fill="#ff694e"/><path d="M25 18H39V58H25Z" fill="${gold}"/><path d="M11 23H19M14 38V44" stroke="#ffcdc2"/>`,
  map: `<path d="M5 18 22 11 42 18 58 12V47L41 55 23 49 5 56Z" fill="${gold}"/><path d="M22 12 41 18V54L22 48Z" fill="#ffad24"/><path d="M11 31Q19 43 32 35" fill="none" stroke-dasharray="3 6"/><path d="M39 40Q12 12 33 5C55-2 63 22 39 40Z" fill="#ff4764"/><circle cx="39" cy="18" r="6" fill="white" stroke-width="3"/>`,
  sound:
    '<path d="M5 24H16L32 10V54L16 41H5Z" fill="white"/><path class="on" d="M42 22Q50 31 42 42M50 11Q67 32 50 53" fill="none" stroke="white" stroke-width="6"/><path class="off" d="M42 22 59 41M59 22 42 41" stroke="white" stroke-width="6"/>',
  full: '<path fill="none" stroke="white" stroke-width="7" d="M7 23V8H22M42 8H57V23M7 42V57H22M42 57H57V42"/>',
  roll: `<path d="M26 10C53-1 72 34 52 45L34 56 12 18Z" fill="#ffb05e"/><ellipse cx="23" cy="37" rx="19" ry="22" transform="rotate(-28 23 37)" fill="#fff2b5"/><path d="M34 48C18 62 4 30 18 26S37 46 24 42L20 37" fill="none" stroke="#d9753c"/><path d="M31 18 34 21M44 30 49 27" stroke="#fe4678"/><path d="M43 15 46 18" stroke="#38ffef"/>`,
  home: '<path d="M10 30V56H26V39H38V56H54V30L32 9Z" fill="white"/><path d="M3 30 32 4 61 30 56 37 32 16 8 37Z" fill="#ff5446"/>',
  star: `<path d="M32 3 41 21 61 24 46 38 50 59 32 49 14 59 18 38 3 24 23 21Z" fill="${gold}"/>`,
}
for (let i = 0; i < 3; i++) {
  const c = [white, '#fa3157', '#ac56ff'][i],
    h = ['#b87045', '#ef3245', '#7136dd'][i]
  paths['tool' + i] =
    `<g transform="rotate(39 32 32)"><path d="M28 13H36V47H28Z" fill="${h}"/><path d="M22 2Q18 14 29 18H35Q46 14 42 2Z" fill="${h}"/><path d="M28 8H36L34 12H30Z" stroke="none" fill="white"/>${i === 2 ? '<path d="M17 51 1 27 19 34 22 25 32 42 43 24 45 36 62 28 49 53Z" fill="#32fffa"/>' : ''}<path d="M${15 - i * 2} 35Q32 31 ${49 + i * 2} 35L${53 + i * 2} 58Q32 65 ${11 - i * 2} 58Z" fill="${c}"/><path d="M15 54Q32 58 49 54" fill="none" stroke="${i === 2 ? 'cyan' : 'white'}"/><path d="M24 40 23 48M32 38V49M40 40 41 48" stroke="${i ? '#ffe667' : '#6382a7'}" stroke-width="3"/></g>`
}
export function icon(key) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#182346" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' +
    paths[key] +
    '</svg>'
  )
}
export function icons() {
  const gradients = [
    ['gold', '#fff864', '#ffb206'],
    ['blue', '#69fbff', '#1380ff'],
    ['ice', '#efffff', '#889bc1'],
    ['orange', '#ffdb70', '#ff8225'],
  ]
  document
    .querySelector('main')
    .insertAdjacentHTML(
      'beforeend',
      '<svg style="position:absolute;width:0;height:0"><defs>' +
        gradients
          .map(
            ([id, a, b]) =>
              `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,
          )
          .join('') +
        '</defs></svg>',
    )
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = icon(e.dataset.icon)
}
