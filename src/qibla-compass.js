import { dialRotation, headingFromOrientation, kaabaScreenAngle } from './qibla.js'

// Kompas kiblat gaya antik. Kad (gigi darjah + utara) berputar mengikut hala telefon.
// Pembaca tetap di atas (▼) menunjukkan hala semasa. Ikon Kaabah ialah sudut kiblat.
// Tiada GPS. Kompas memberi utara magnet; pembetulan manual ‹ › disimpan dalam localStorage.
const OFFSET_KEY = 'solat-offline.qibla-offset.v1'
const ALIGN_TOLERANCE = 3
const NO_DATA_MS = 2500
const SVG_NS = 'http://www.w3.org/2000/svg'

const INK = '#4a2f17'
const BRASS = '#b8892f'
const BRASS_DARK = '#6b4a1c'
const PARCHMENT = '#f6ead0'
const LETTERS = { 0: 'U', 90: 'T', 180: 'S', 270: 'B' }

function el(tag, attrs = {}, parent) {
  const node = document.createElementNS(SVG_NS, tag)
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v))
  if (parent) parent.appendChild(node)
  return node
}

const point = (r, deg) => {
  const rad = deg * Math.PI / 180
  return [r * Math.sin(rad), -r * Math.cos(rad)]
}

// Lukis kad kompas: gigi (band), tanda darjah, nombor, dan mawar angin di tengah.
function buildCard(card) {
  el('circle', { r: 120, fill: BRASS, stroke: BRASS_DARK, 'stroke-width': 2 }, card)
  el('circle', { r: 104, fill: '#efdca8', stroke: BRASS_DARK, 'stroke-width': 1 }, card)
  for (let d = 0; d < 360; d += 5) {
    const major = d % 30 === 0
    const medium = d % 10 === 0
    const len = major ? 16 : medium ? 10 : 6
    const [x1, y1] = point(120, d)
    const [x2, y2] = point(120 - len, d)
    el('line', { x1, y1, x2, y2, stroke: INK, 'stroke-width': major ? 2 : medium ? 1.2 : 0.8 }, card)
  }
  el('circle', { r: 88, fill: PARCHMENT, stroke: '#8a6a2e', 'stroke-width': 1.5 }, card)
  for (let d = 0; d < 360; d += 30) {
    const [x, y] = point(96, d)
    const letter = LETTERS[d]
    const label = el('text', {
      x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central',
      fill: letter ? '#7a3e12' : INK,
      'font-family': 'Georgia, "Times New Roman", serif',
      'font-size': letter ? 17 : 13,
      'font-weight': 700
    }, card)
    label.textContent = letter || String(d)
  }
  // Mawar angin: 4 utama (lebih panjang) dan 4 pancang pertengahan.
  for (let d = 0; d < 360; d += 45) {
    const cardinal = d % 90 === 0
    const [tx, ty] = point(cardinal ? 74 : 46, d)
    const [lx, ly] = point(7, d - 90)
    const [rx, ry] = point(7, d + 90)
    el('polygon', {
      points: `${tx},${ty} ${lx},${ly} ${rx},${ry}`,
      fill: cardinal ? '#8a6a2e' : '#d9bf86',
      stroke: '#8a6a2e', 'stroke-width': 0.6
    }, card)
  }
  el('circle', { r: 6, fill: BRASS_DARK, stroke: INK, 'stroke-width': 1 }, card)
}

// Ikon Kaabah (kiub hitam dengan kain emas) dilukis di sudut kiblat.
function buildKaaba(group) {
  const icon = el('g', { transform: 'scale(1.6)' }, group)
  el('circle', { r: 9, fill: PARCHMENT, stroke: '#c9a24a', 'stroke-width': 1.2 }, icon)
  el('rect', { x: -6, y: -6.5, width: 12, height: 13, rx: 1, fill: '#1f1a16' }, icon)
  el('rect', { x: -6, y: -2, width: 12, height: 2.4, fill: '#c9a24a' }, icon)
  el('rect', { x: -2, y: 2.5, width: 4, height: 4, fill: '#5a4636' }, icon)
}

export function initQiblaCompass({ startButton, svg, dial, heading, status, degree, offsetMinus, offsetPlus, offsetReset, getQiblaDeg, getLocationName }) {
  let listening = false
  let lastHeading = null
  let watchdog = null
  let unavailable = ''
  let offset = loadOffset()

  const card = el('g', {}, svg)
  buildCard(card)
  const marker = el('g', {}, svg)
  buildKaaba(marker)
  // Pembaca tetap di atas dail (di luar gigi).
  el('polygon', { points: '0,-122 -8,-136 8,-136', fill: BRASS, stroke: INK, 'stroke-width': 1.2 }, svg)

  const show = message => { status.textContent = message }

  function loadOffset() {
    try {
      const value = Number(localStorage.getItem(OFFSET_KEY))
      return Number.isFinite(value) ? value : 0
    } catch {
      return 0
    }
  }

  function saveOffset() {
    try { localStorage.setItem(OFFSET_KEY, String(offset)) } catch { /* abaikan */ }
  }

  function screenAngle() {
    if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle
    return typeof window.orientation === 'number' ? window.orientation : 0
  }

  function render() {
    const qibla = getQiblaDeg()
    if (qibla === null) {
      marker.setAttribute('visibility', 'hidden')
      degree.textContent = 'Di Kaabah. Kiblat tidak berkenaan.'
      heading.textContent = ''
      show('Kiblat tidak berkenaan di lokasi ini.')
      return
    }
    marker.removeAttribute('visibility')
    const rotation = lastHeading === null ? 0 : dialRotation(lastHeading, offset)
    card.setAttribute('transform', `rotate(${rotation.toFixed(2)})`)
    const screenDeg = kaabaScreenAngle(qibla, rotation)
    const [mx, my] = point(150, screenDeg)
    marker.setAttribute('transform', `translate(${mx.toFixed(2)} ${my.toFixed(2)})`)
    const aligned = lastHeading !== null && (screenDeg < ALIGN_TOLERANCE || screenDeg > 360 - ALIGN_TOLERANCE)
    dial.dataset.aligned = aligned ? 'true' : 'false'
    dial.setAttribute('aria-label', `Kompas kiblat untuk ${getLocationName()}`)
    degree.textContent = `Kiblat ${qibla.toFixed(1)}° dari utara benar`
    if (lastHeading === null) {
      heading.textContent = '— °'
      if (unavailable) show(unavailable)
      else show(listening ? 'Menunggu sensor...' : 'Tekan "Aktifkan kompas".')
    } else {
      const reading = (((lastHeading - offset) % 360) + 360) % 360
      heading.textContent = `${Math.round(reading)}°`
      if (unavailable) show(unavailable)
      else show(aligned
        ? 'Menghadap kiblat.'
        : `Pusing sehingga Kaabah sejajar dengan ▼ (${Math.round(qibla)}°).`)
    }
    offsetMinus.textContent = '‹ 1°'
    offsetPlus.textContent = '1° ›'
  }

  // Telefon tanpa sensor magnet: sembunyikan kawalan sensor, kekal papar sudut kiblat.
  function setUnavailable(message) {
    unavailable = message
    listening = false
    if (watchdog) { clearTimeout(watchdog); watchdog = null }
    dial.closest('.compass-box')?.classList.add('no-sensor')
    render()
  }

  // Penapis mudah supaya dail tidak bergegar. Sudut dicampur mengikut lengkok terpendek.
  function smooth(next) {
    if (lastHeading === null) return next
    const diff = ((next - lastHeading + 540) % 360) - 180
    return (lastHeading + diff * 0.35 + 360) % 360
  }

  function clearWatchdog() {
    if (watchdog) { clearTimeout(watchdog); watchdog = null }
  }

  function armWatchdog() {
    clearWatchdog()
    watchdog = setTimeout(() => {
      if (lastHeading === null) {
        setUnavailable('Sensor tidak memberi data.')
      }
    }, NO_DATA_MS)
  }

  function onOrientation(event) {
    const raw = headingFromOrientation(event, screenAngle())
    if (raw === null) return
    lastHeading = smooth(raw)
    clearWatchdog()
    render()
  }

  function nudge(step) {
    offset = (((offset + step) % 360) + 360) % 360
    saveOffset()
    render()
  }

  // Dalam APK: sensor dibaca oleh kod Android (SensorManager) dan dihantar ke sini.
  function startNative() {
    listening = true
    startButton.textContent = 'Kompas aktif'
    startButton.disabled = true
    armWatchdog()
    window.SolatNative.start()
    render()
  }

  async function start() {
    if (listening) return
    if (window.SolatNative && typeof window.SolatNative.start === 'function') {
      startNative()
      return
    }
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setUnavailable('Sensor tidak disokong. Guna app Kompas telefon.')
      return
    }
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const answer = await DeviceOrientationEvent.requestPermission()
        if (answer !== 'granted') {
          show('Kebenaran sensor ditolak. Benarkan dalam tetapan pelayar, kemudian cuba semula.')
          return
        }
      }
    } catch {
      show('Gagal minta kebenaran sensor. Cuba lagi.')
      return
    }
    window.addEventListener('deviceorientationabsolute', onOrientation)
    window.addEventListener('deviceorientation', onOrientation)
    listening = true
    startButton.textContent = 'Kompas aktif'
    startButton.disabled = true
    armWatchdog()
    render()
  }

  startButton.addEventListener('click', start)
  offsetMinus.addEventListener('click', () => nudge(-1))
  offsetPlus.addEventListener('click', () => nudge(1))
  offsetReset.addEventListener('click', () => { offset = 0; saveOffset(); render() })

  // Hook untuk kod native (MainActivity.java).
  window.solatNativeHeading = value => {
    if (!Number.isFinite(value)) return
    lastHeading = smooth(value)
    clearWatchdog()
    render()
  }
  // Maklumat sensor peranti (untuk penyahpepijatan sahaja, tidak dipaparkan).
  window.solatNativeInfo = () => {}
  window.solatNativeNoSensor = () => setUnavailable('Telefon ini tiada magnetometer.')
  window.solatNativeError = message => {
    listening = false
    show(String(message || 'Ralat sensor.'))
    startButton.disabled = false
    startButton.textContent = 'Cuba semula'
  }

  render()
  return { start, refresh: render }
}
