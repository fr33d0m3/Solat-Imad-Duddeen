import { dialRotation, headingFromOrientation, kaabaScreenAngle } from './qibla.js'

// Dail kiblat: cincin utara berputar mengikut hala telefon, ikon Kaabah kekal pada sudut kiblat.
// Tanpa sensor, dail memaparkan utara di atas. Pengguna boleh betulkan sisihan magnet dengan butang ‹ ›.
// Tiada lokasi (GPS) diminta; hanya sensor orientasi dibaca selepas butang ditekan.
const OFFSET_KEY = 'solat-offline.qibla-offset.v1'

export function initQiblaCompass({ startButton, dial, ring, arm, status, degree, offsetMinus, offsetPlus, offsetReset, getQiblaDeg, getLocationName }) {
  let listening = false
  let lastHeading = null
  let offset = loadOffset()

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

  function render() {
    const qibla = getQiblaDeg()
    if (qibla === null) {
      arm.hidden = true
      degree.textContent = 'Anda berada di Kaabah. Kiblat tidak berkenaan.'
      show('Kiblat tidak berkenaan di lokasi ini.')
      return
    }
    arm.hidden = false
    arm.style.transform = `rotate(${qibla.toFixed(2)}deg)`
    const rotation = lastHeading === null ? 0 : dialRotation(lastHeading, offset)
    ring.style.transform = `rotate(${rotation.toFixed(2)}deg)`
    ring.style.setProperty('--ring-rot', rotation.toFixed(2))
    const screen = kaabaScreenAngle(qibla, rotation)
    const icon = arm.querySelector('.kaaba-icon')
    if (icon) icon.style.transform = `translate(-50%, -50%) rotate(${(-screen).toFixed(2)}deg)`
    dial.dataset.aligned = screen < 5 || screen > 355 ? 'true' : 'false'
    degree.textContent = `Kiblat ${qibla.toFixed(1)}° dari utara benar`
    if (lastHeading === null) {
      show(listening ? 'Mencari hala telefon...' : 'Utara di atas. Tekan "Aktifkan kompas" untuk jejak arah.')
    } else {
      show(dial.dataset.aligned === 'true' ? 'Anda menghadap kiblat.' : 'Pusingkan telefon sehingga ikon Kaabah berada di atas ▲.')
    }
    offsetMinus.textContent = '‹ 1°'
    offsetPlus.textContent = '1° ›'
    dial.setAttribute('aria-label', `Dail kiblat untuk ${getLocationName()}`)
  }

  function onOrientation(event) {
    const heading = headingFromOrientation(event)
    if (heading === null) {
      show('Sensor tidak memberi hala yang boleh dipercayai pada peranti ini.')
      return
    }
    lastHeading = heading
    render()
  }

  function nudge(step) {
    offset = (((offset + step) % 360) + 360) % 360
    saveOffset()
    render()
  }

  async function start() {
    if (listening) return
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      show('Peranti atau pelayar ini tidak menyokong sensor orientasi. Dail tetap boleh dilihat di atas.')
      return
    }
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const answer = await DeviceOrientationEvent.requestPermission()
        if (answer !== 'granted') {
          show('Kebenaran sensor ditolak. Dail tetap boleh dilihat tanpa sensor.')
          return
        }
      }
    } catch {
      show('Tidak dapat meminta kebenaran sensor. Cuba lagi.')
      return
    }
    window.addEventListener('deviceorientationabsolute', onOrientation)
    window.addEventListener('deviceorientation', onOrientation)
    listening = true
    dial.hidden = false
    startButton.textContent = 'Kompas aktif'
    startButton.disabled = true
    render()
  }

  startButton.addEventListener('click', start)
  offsetMinus.addEventListener('click', () => nudge(-1))
  offsetPlus.addEventListener('click', () => nudge(1))
  offsetReset.addEventListener('click', () => { offset = 0; saveOffset(); render() })

  return { start, refresh: render }
}
