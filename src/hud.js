import sheet from './hud.webp?inline'
import rounded from '@fontsource/fredoka/files/fredoka-latin-700-normal.woff2?inline'
import latin from '@fontsource/montserrat/files/montserrat-latin-900-normal.woff2?inline'
import { icon, icons } from './icons.js'
import {
  tools,
  zones,
  count,
  value,
  costs,
  quests,
  tapPower,
  pace,
  sites,
  inside,
  holdTime,
  order,
  buy,
  train,
  claim,
  zoneAt,
  requirement,
  canEnter,
} from './game.js'
const $ = (id) => document.getElementById(id)
const fmt = (v) => v.toLocaleString('en-US')
const label = (id, s) => {
  if ($(id).textContent !== s) $(id).textContent = s
}
const html = (id, s) => {
  if ($(id).dataset.value !== s) {
    $(id).dataset.value = s
    $(id).innerHTML = s
  }
}
const price = (n) => icon('coin') + fmt(n)
export function hud(p, canvas, actions) {
  const font = new FontFace('Montserrat', 'url(' + latin + ')', { weight: '900' })
  document.fonts.add(font)
  const display = new FontFace('Fredoka', 'url(' + rounded + ')', { weight: '700' })
  document.fonts.add(display)
  display.load().catch(console.warn)
  font.load().catch(console.warn)
  icons(sheet)
  let modal = '',
    timer,
    lastFocus
  function toast(text) {
    label('message', text)
    $('message').hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => ($('message').hidden = true), 1950)
  }
  function popup(text, key, x = '50%', y = '47%') {
    const el = document.createElement('div')
    el.className = 'pop'
    el.style.left = x
    el.style.top = y
    el.innerHTML = icon(key) + text
    $('hud').append(el)
    el.onanimationend = () => el.remove()
  }
  function close() {
    $('overlay').hidden = true
    modal = ''
    canvas.inert = $('hud').inert = false
    lastFocus?.focus?.({ preventScroll: true })
  }
  function open(name) {
    if (!modal) lastFocus = document.activeElement
    modal = name
    canvas.inert = $('hud').inert = true
    canvas.dispatchEvent(new Event('suspendinput'))
    $('overlay').hidden = false
    $('items').scrollTop = 0
    render()
    $('close').focus({ preventScroll: true })
  }
  function render() {
    label('title', { shop: 'Shovels', speed: 'Speed training', quests: 'Quests', map: 'Travel' }[modal])
    html('wallet', price(p.cash))
    const list = $('items'),
      top = list.scrollTop
    list.replaceChildren()
    function row(name, desc, button, fn, thumb, tag, color = '#52caf5', active = false) {
      const e = document.createElement('div')
      e.className = 'row' + (active ? ' active' : '')
      e.style.setProperty('--rarity', color)
      e.innerHTML =
        (thumb ? '<div class="thumb">' + icon(thumb) + '</div>' : '') +
        '<div class="desc">' +
        (tag ? '<span class="tag">' + tag + '</span>' : '') +
        name +
        '<small>' +
        desc +
        '</small></div><button class="btn">' +
        button +
        '</button>'
      const b = e.querySelector('button')
      b.disabled = !fn
      b.onclick = () => {
        if (!fn()) return
        actions.success()
        if (modal) render()
      }
      list.append(e)
    }
    let note = ''
    if (modal === 'shop') {
      tools.forEach((b, i) => {
        const active = p.tool === i,
          big = count(p) > b.capacity,
          owned = p.owned[i]
        row(
          b.name,
          b.capacity + ' scoops · ' + b.width + ' m wide' + (b.power ? ' · +' + b.power + ' push' : ''),
          active ? 'Equipped' : big ? 'Sell first' : owned ? 'Equip' : price(b.price),
          !active && !big && (owned || p.cash >= b.price) && (() => buy(p, i)),
          'tool' + i,
          b.rarity,
          b.color,
          active,
        )
      })
      note = 'Equipped shovels add push power in thick ice cream.'
    } else if (modal === 'speed') {
      row(
        'Speed  ·  Lv. ' + p.speed,
        pace(p).toFixed(2) +
          ' m/s' +
          (p.speed < costs.length ? '  →  ' + (pace(p) + 0.55).toFixed(2) + ' m/s' : ''),
        p.speed === costs.length ? 'Max' : price(costs[p.speed]),
        p.cash >= costs[p.speed] && (() => train(p)),
        'boot',
      )
      row(
        'Strength',
        'Every two speed levels add +1 per tap.',
        '+' + tapPower(p) + ' / tap',
        null,
        'muscle',
        null,
        '#ffa814',
      )
      note = 'Tap anywhere on the snow or press Space to train.'
    } else if (modal === 'map') {
      row(
        'Frosty Plaza',
        'Shovels, speed training and sales',
        'Go',
        () => {
          close()
          actions.travel(-1)
          return true
        },
        'home',
      )
      zones.forEach((b, i) => {
        const unlocked = p.best >= i
        row(
          b.name,
          b.flavor +
            ' · ' +
            b.price +
            ' per scoop<br>' +
            (unlocked
              ? 'Travel unlocked'
              : canEnter(p, i)
                ? 'Reach the gate to unlock travel'
                : requirement(i)),
          unlocked ? 'Go' : 'Locked',
          unlocked &&
            (() => {
              close()
              actions.travel(i)
              return true
            }),
          'roll' + i,
          'Area ' + (i + 1),
          b.trim,
        )
      })
      note = 'Walk to each new area once to unlock fast travel.'
    } else {
      const q = order(p)
      row(
        'Ice cream order',
        'Sell ' + zones[q.i].flavor.toLowerCase() + ' scoops · ' + p.served + ' / ' + q.goal,
        '+' + price(q.reward),
        null,
        'roll' + q.i,
        'Auto bonus',
        zones[q.i].trim,
      )
      const rank = ([, key, n], i) => (p.claimed[i] ? 2 : p[key] >= n ? 0 : 1)
      quests
        .map((q, i) => i)
        .sort((a, b) => rank(quests[a], a) - rank(quests[b], b))
        .forEach((i) => {
          const [name, key, n, reward] = quests[i]
          const ready = p[key] >= n && !p.claimed[i]
          row(
            name,
            Math.min(n, p[key]) + ' / ' + n + ' · ' + fmt(reward) + ' coins',
            p.claimed[i] ? 'Done' : ready ? 'Claim' : 'In progress',
            ready && (() => claim(p, i)),
            null,
            null,
            undefined,
            ready,
          )
        })
      note = 'Collect 5 coins less than 4 seconds apart for a 10-second coin rush!'
    }
    label('note', note)
    list.scrollTop = top
  }
  $('tool').onclick = () => open('shop')
  $('map').onclick = () => open('map')
  $('quests').onclick = () => open('quests')
  $('close').onclick = close
  $('overlay').onclick = (e) => {
    if (e.target === $('overlay')) close()
  }
  $('power').onclick = () => actions.tap()
  $('back').onclick = () => actions.travel(-2)
  for (const id of ['power', 'back']) $(id).addEventListener('pointerdown', (e) => e.preventDefault())
  addEventListener('keydown', (e) => {
    if (modal) {
      if (e.code === 'Escape') close()
      return
    }
    if (e.code === 'Space' && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault()
      if (!e.repeat) actions.tap()
    }
    if (e.code === 'KeyQ' && !e.repeat) open('quests')
    if (e.code === 'KeyR' && !e.repeat && count(p)) actions.travel(-2)
  })
  let previousZone = -1,
    banner
  function announceZone(i) {
    if (i === previousZone) return
    previousZone = i
    const node = $('location')
    banner?.cancel()
    node.hidden = i < 0
    if (i < 0) return
    node.textContent = zones[i].emoji + '  ' + zones[i].name
    banner = node.animate(
      [{ opacity: 0 }, { opacity: 1, offset: 0.09 }, { opacity: 1, offset: 0.72 }, { opacity: 0 }],
      { duration: 2800, easing: 'linear' },
    )
    banner.onfinish = () => {
      node.hidden = true
    }
  }
  function update(pos, elapsed, combo) {
    const b = tools[p.tool],
      n = count(p),
      v = value(p),
      i = zoneAt(pos.z)
    label('cash', fmt(p.cash))
    label('strength', fmt(p.strength))
    label('gain', '+' + tapPower(p) + ' / tap')
    label('load', n + ' / ' + b.capacity)
    html(
      'flavorIcon',
      icon(
        'roll' +
          Math.max(
            0,
            p.roll.findLastIndex((n) => n > 0),
          ),
      ),
    )
    $('tool').style.setProperty('--rarity', b.color)
    $('tool').title = b.name
    html('tool', icon('tool' + p.tool) + '<span>' + b.rarity + '</span>')
    $('fill').style.width = (n / b.capacity) * 100 + '%'
    $('badge').hidden = !quests.some((q, j) => !p.claimed[j] && p[q[1]] >= q[2])
    const near = inside(pos, sites.sell, 1.14),
      selling = elapsed > 0
    const q = order(p),
      bonus = p.served + p.roll[q.i] >= q.goal ? q.reward : 0
    $('back').hidden = !n || near
    $('offer').hidden = !near
    $('hold').hidden = !selling
    $('meter').hidden = selling
    if (near) html('offer', v ? 'Sell for ' + price(v + bonus) : 'Roll is empty')
    if (n && !near) html('back', (n === b.capacity ? 'Full! ' : '') + 'Return to sell ' + price(v + bonus))
    $('bar').style.width = (elapsed / holdTime) * 100 + '%'
    announceZone(i)
    $('chain').hidden = !combo.chain && !combo.time
    if (combo.time) label('chain', '2× coins  ·  ' + Math.ceil(combo.time) + 's')
    else if (combo.chain)
      label('chain', combo.chain + ' / 5 for rush  ·  ' + Math.ceil(combo.remaining) + 's')
    let tip = ''
    if (i >= 0) {
      const next = zones[i + 1]
      if (next && next.start + pos.z < 7 && !canEnter(p, i + 1)) tip = 'Need ' + requirement(i + 1)
      else if (!n) tip = 'Move over fresh ice cream'
    } else if (near && n && !selling) tip = 'Stand on SELL'
    else if (!n && !p.sales && !near)
      tip = navigator.maxTouchPoints
        ? 'Tap for strength  ·  Drag to scoop'
        : p.strength
          ? 'Drag or use WASD to scoop'
          : 'Tap for strength   ·   Drag or WASD to move'
    $('hint').hidden = !tip
    if (tip) {
      label('hint', tip)
      $('hint').style.bottom = near || n ? 'calc(var(--bottom) + 2.61rem)' : ''
    }
  }
  return {
    get open() {
      return !!modal
    },
    show: open,
    toast,
    popup,
    update,
  }
}
