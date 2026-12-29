import { BURUJ_12, SKY_OBJECTS, skyObjectById } from './star-data.js'
import { BURUJ_GLYPHS } from './buruj-glyphs.js'
import {
  calculateSkyObject,
  formatDeclination,
  formatRaHours
} from './star-astronomy.js'
import { timeStringInZone, todayStringInZone } from './time.js'

const byId = id => document.getElementById(id)

function element(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

function objectOptionText(object) {
  if (object.kind === 'body') {
    const traditional = object.traditional && object.traditional !== object.name
      ? ` (${object.traditional})`
      : ''
    return `${object.name}${traditional}`
  }
  return `${object.name} — ${object.context || object.constellationName}`
}

function eventText(event) {
  if (!event) return 'Tiada dalam 24 jam'
  return `${event.localDate} · ${event.localTime}`
}

export function initStarsPanel({ getLocation, getDefaultDate }) {
  if (!byId('stars-panel')) return null
  const readPanel = byId('stars-read')
  const usePanel = byId('stars-use')
  const readButton = byId('stars-mode-read')
  const useButton = byId('stars-mode-use')
  const objectSelect = byId('star-object')
  const dateInput = byId('star-date')
  const timeInput = byId('star-time')
  const form = byId('star-form')
  const status = byId('star-status')
  const resultBox = byId('star-result')
  const locationNote = byId('star-location-note')
  let mode = 'read'

  function setStatus(message, kind = '') {
    status.textContent = message
    status.className = `status${kind ? ` ${kind}` : ''}`
  }

  function safeLocation() {
    try {
      return getLocation()
    } catch {
      return null
    }
  }

  function refreshContext() {
    const location = safeLocation()
    locationNote.textContent = location
      ? `Lokasi daripada borang app: ${location.nama} · ${location.lat.toFixed(4)}, ${location.lon.toFixed(4)} · ${location.timeZone}`
      : 'Semak lokasi dan timezone dalam borang app sebelum kiraan.'
  }

  function switchMode(nextMode, focus = false) {
    mode = nextMode === 'use' ? 'use' : 'read'
    const isRead = mode === 'read'
    readPanel.hidden = !isRead
    usePanel.hidden = isRead
    readButton.setAttribute('aria-selected', String(isRead))
    useButton.setAttribute('aria-selected', String(!isRead))
    readButton.tabIndex = isRead ? 0 : -1
    useButton.tabIndex = isRead ? -1 : 0
    if (focus) (isRead ? readButton : useButton).focus()
    if (!isRead) refreshContext()
  }

  function populateObjects() {
    objectSelect.replaceChildren()
    const groups = [
      ['classical', 'Bintang 7 / jasad samawi klasik'],
      ['modern-planets', 'Planet moden'],
      ['zodiac', '12 bintang wakil buruj/zodiak'],
      ['navigation', 'Belantik, Bintang Tiga Beradik, Pari & Biduk'],
      ['bright', 'Bintang terang lain']
    ]
    for (const [group, label] of groups) {
      const objects = SKY_OBJECTS.filter(object => object.group === group)
      if (!objects.length) continue
      const optgroup = document.createElement('optgroup')
      optgroup.label = label
      for (const object of objects) {
        const option = document.createElement('option')
        option.value = object.id
        option.textContent = objectOptionText(object)
        optgroup.append(option)
      }
      objectSelect.append(optgroup)
    }
    objectSelect.value = 'star-sirius'
  }

  function burujGlyph(id) {
    const svgNs = 'http://www.w3.org/2000/svg'
    const svg = document.createElementNS(svgNs, 'svg')
    svg.setAttribute('viewBox', '0 0 48 48')
    svg.setAttribute('class', 'buruj-glyph')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('focusable', 'false')
    const path = document.createElementNS(svgNs, 'path')
    path.setAttribute('d', BURUJ_GLYPHS[id] || '')
    path.setAttribute('fill', 'none')
    path.setAttribute('stroke', 'currentColor')
    path.setAttribute('stroke-width', '1.5')
    path.setAttribute('stroke-linecap', 'round')
    path.setAttribute('stroke-linejoin', 'round')
    svg.append(path)
    // Garisan kedua yang sedikit beralih memberi kesan lakaran tangan; masih garis sahaja.
    const sketch = document.createElementNS(svgNs, 'path')
    sketch.setAttribute('d', BURUJ_GLYPHS[id] || '')
    sketch.setAttribute('fill', 'none')
    sketch.setAttribute('stroke', 'currentColor')
    sketch.setAttribute('stroke-width', '1.1')
    sketch.setAttribute('stroke-linecap', 'round')
    sketch.setAttribute('stroke-linejoin', 'round')
    sketch.setAttribute('opacity', '0.45')
    sketch.setAttribute('transform', 'translate(0.6 -0.5)')
    svg.append(sketch)
    return svg
  }

  function renderBuruj() {
    const list = byId('buruj-list')
    list.replaceChildren()
    BURUJ_12.forEach((item, index) => {
      const card = element('article', 'buruj-card')
      card.append(element('span', 'buruj-number', String(index + 1).padStart(2, '0')))
      card.append(burujGlyph(item.id))
      const copy = element('div', 'buruj-copy')
      const title = element('h3', '', `${item.traditional} `)
      title.append(element('span', '', `(${item.modern} — ${item.malay})`))
      copy.append(title)
      copy.append(element('p', 'buruj-meta', `IAU: ${item.iau} · Ejaan lain: ${item.variants}`))
      const star = skyObjectById(item.starId)
      const button = element('button', 'button ghost buruj-use', `Guna bintang wakil: ${star.name}`)
      button.type = 'button'
      button.dataset.starId = item.starId
      copy.append(button)
      card.append(copy)
      list.append(card)
    })
  }

  function renderResult(result) {
    const { object, location } = result
    resultBox.hidden = false
    byId('star-result-title').textContent = objectOptionText(object)
    byId('star-result-badge').textContent = object.kind === 'star' ? 'BINTANG · KOORDINAT J2000' : 'JASAD SAMAWI'
    byId('star-result-context').textContent = `${location.nama} · ${result.requestedLocal}`
    byId('star-altitude').textContent = `${result.horizontal.altitudeDegrees.toFixed(1)}°`
    byId('star-azimuth').textContent = `${result.horizontal.azimuthDegrees.toFixed(1)}° · ${result.horizontal.cardinal}`
    byId('star-rise').textContent = eventText(result.rise)
    byId('star-set').textContent = eventText(result.set)
    const catalog = object.kind === 'star'
      ? `Katalog J2000: RA ${object.ra.toFixed(6)}j, Dec ${object.dec.toFixed(6)}° · ${object.constellationName} · ${object.sourceId}`
      : `Objek: ${object.body}`
    byId('star-coordinates').textContent = `RA/Dec of date: ${formatRaHours(result.equatorial.raHours)} / ${formatDeclination(result.equatorial.decDegrees)} · ${catalog}`
    byId('star-details').textContent = JSON.stringify(result, null, 2)
  }

  function calculate() {
    try {
      const location = getLocation()
      const result = calculateSkyObject(objectSelect.value, {
        location,
        date: dateInput.value,
        time: timeInput.value
      })
      renderResult(result)
      const missing = [result.rise, result.set].filter(event => !event).length
      setStatus(
        missing
          ? `Dikira offline. ${missing === 2 ? 'Tiada terbit/tenggelam' : 'Satu kejadian'} tiada dalam 24 jam; semak latitude dan ufuk.`
          : 'Dikira sepenuhnya pada peranti. Terbit/tenggelam ialah kejadian seterusnya dalam 24 jam.',
        missing ? '' : 'success'
      )
      return result
    } catch (error) {
      resultBox.hidden = true
      setStatus(error instanceof Error ? error.message : 'Kiraan langit gagal. Semak input.', 'error')
      return null
    }
  }

  function setDefaults() {
    const location = safeLocation()
    const timeZone = location?.timeZone || 'UTC'
    dateInput.value = getDefaultDate?.() || todayStringInZone(timeZone)
    timeInput.value = timeStringInZone(new Date(), timeZone)
  }

  readButton.addEventListener('click', () => switchMode('read'))
  useButton.addEventListener('click', () => switchMode('use'))
  for (const button of [readButton, useButton]) {
    button.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      switchMode(mode === 'read' ? 'use' : 'read', true)
    })
  }
  byId('buruj-list').addEventListener('click', event => {
    const button = event.target.closest('button[data-star-id]')
    if (!button) return
    objectSelect.value = button.dataset.starId
    switchMode('use')
    calculate()
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    calculate()
  })
  byId('star-use-now').addEventListener('click', () => {
    const location = safeLocation()
    if (location) {
      timeInput.value = timeStringInZone(new Date(), location.timeZone)
      dateInput.value = todayStringInZone(location.timeZone)
    }
    calculate()
  })

  populateObjects()
  renderBuruj()
  setDefaults()
  refreshContext()
  switchMode('read')

  return {
    calculate,
    refreshContext,
    switchMode,
    get mode() { return mode }
  }
}
