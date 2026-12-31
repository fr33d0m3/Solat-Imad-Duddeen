import {
  DEFAULT_LOCATION,
  PRESETS,
  deleteSavedLocation,
  loadLocation,
  loadSavedLocations,
  normalizeLocation,
  presetLocation,
  saveLocation,
  saveSavedLocation,
  timezoneForCoordinates,
  validTimeZone
} from './location.js'
import {
  DEFAULT_METHOD,
  METHODS,
  PRAYER_LABELS,
  calculatePrayerTimes
} from './prayer.js'
import { todayStringInZone } from './time.js'
import { initStarsPanel } from './stars-panel.js'
import { initZodiacZoom } from './zodiac-zoom.js'
import { cardinalLabel, qiblaBearing } from './qibla.js'
import { initQiblaCompass } from './qibla-compass.js'

const byId = id => document.getElementById(id)
const form = byId('settings-form')
const presetSelect = byId('preset')
const methodSelect = byId('method')
const savedLocationSelect = byId('saved-location')
const deleteSavedButton = byId('delete-saved-location')
const saveLocationStatus = byId('save-location-status')
const dateInput = byId('date')
const timezoneInput = byId('timezone')
const status = byId('status')
const prayerKeys = Object.keys(PRAYER_LABELS)
let currentLocation = loadLocation()
let starsPanel = null
let timezoneUserEdited = false
let qiblaCoords = null
let qiblaCompass = null

function setStatus(message, kind = '') {
  status.textContent = message
  status.className = `status${kind ? ` ${kind}` : ''}`
}

function populatePresets() {
  const groups = new Map()
  for (const preset of PRESETS) {
    const region = preset.region || 'Lain-lain'
    if (!groups.has(region)) groups.set(region, [])
    groups.get(region).push(preset)
  }
  for (const [region, presets] of groups) {
    const group = document.createElement('optgroup')
    group.label = region
    for (const preset of presets) {
      const option = document.createElement('option')
      option.value = preset.id
      option.textContent = preset.country ? `${preset.nama} — ${preset.country}` : preset.nama
      group.append(option)
    }
    presetSelect.append(group)
  }
  const manual = document.createElement('option')
  manual.value = 'manual'
  manual.textContent = 'Lokasi manual — isi lat/long sendiri'
  presetSelect.append(manual)
}

function populateMethods() {
  for (const method of METHODS) {
    const option = document.createElement('option')
    option.value = method.id
    option.textContent = method.label
    methodSelect.append(option)
  }
  methodSelect.value = DEFAULT_METHOD
}

function populateAdjustments() {
  const container = byId('adjustments')
  for (const key of prayerKeys) {
    const label = document.createElement('label')
    label.className = 'field'
    const text = document.createElement('span')
    text.textContent = `${PRAYER_LABELS[key]} (minit)`
    const input = document.createElement('input')
    input.type = 'number'
    input.step = '1'
    input.value = '0'
    input.dataset.adjustment = key
    input.setAttribute('aria-label', `Pelarasan ${PRAYER_LABELS[key]} dalam minit`)
    label.append(text, input)
    container.append(label)
  }
}

function setLocationFields(location) {
  const hasPreset = location.presetId !== 'manual'
    && PRESETS.some(preset => preset.id === location.presetId)
  presetSelect.value = hasPreset ? location.presetId : 'manual'
  byId('location-name').value = location.nama
  byId('latitude').value = String(location.lat)
  byId('longitude').value = String(location.lon)
  byId('elevation').value = String(location.elev ?? '')
  timezoneInput.value = location.timeZone
  timezoneUserEdited = false
}

function setSaveStatus(message, kind = '') {
  saveLocationStatus.textContent = message
  saveLocationStatus.className = `status${kind ? ` ${kind}` : ''}`
}

function populateSavedLocations(selectedId = '') {
  const locations = loadSavedLocations()
  savedLocationSelect.replaceChildren()
  const placeholder = document.createElement('option')
  placeholder.value = ''
  placeholder.textContent = locations.length ? 'Pilih lokasi tersimpan…' : 'Belum ada lokasi tersimpan'
  savedLocationSelect.append(placeholder)
  for (const location of locations) {
    const option = document.createElement('option')
    option.value = location.id
    option.textContent = `${location.nama} — ${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`
    savedLocationSelect.append(option)
  }
  savedLocationSelect.value = selectedId
  deleteSavedButton.disabled = !locations.some(location => location.id === selectedId)
}

function selectedSavedLocation() {
  return loadSavedLocations().find(location => location.id === savedLocationSelect.value)
}

function saveCurrentLocation() {
  const nama = byId('location-name').value.trim()
  if (!nama) {
    setSaveStatus('Berikan nama lokasi sendiri sebelum menyimpan.', 'error')
    byId('location-name').focus()
    return
  }
  try {
    const location = saveSavedLocation({
      nama,
      lat: byId('latitude').value,
      lon: byId('longitude').value,
      elev: byId('elevation').value,
      timeZone: timezoneInput.value.trim() || undefined
    })
    presetSelect.value = 'manual'
    setLocationFields(location)
    dateInput.value = todayStringInZone(location.timeZone)
    populateSavedLocations(location.id)
    const result = calculate()
    if (!result) {
      setSaveStatus('Lokasi disimpan, tetapi kiraan tidak berjaya. Semak tetapan dan cuba semula.', 'error')
      return
    }
    setSaveStatus(`Lokasi “${location.nama}” disimpan pada peranti ini. Ia boleh dipilih semula dari dropdown lokasi tersimpan.`, 'success')
  } catch (error) {
    setSaveStatus(error instanceof Error ? error.message : 'Lokasi tidak dapat disimpan.', 'error')
  }
}

function loadSelectedSavedLocation() {
  const location = selectedSavedLocation()
  deleteSavedButton.disabled = !savedLocationSelect.value
  if (!location) {
    setSaveStatus('Pilih lokasi tersimpan yang sah.', 'error')
    return
  }
  presetSelect.value = 'manual'
  setLocationFields(location)
  dateInput.value = todayStringInZone(location.timeZone)
  const result = calculate()
  if (!result) {
    setSaveStatus('Lokasi dimuatkan, tetapi kiraan tidak berjaya. Semak tetapan.', 'error')
    return
  }
  setSaveStatus(`Lokasi “${location.nama}” dimuatkan dan digunakan untuk kiraan.`, 'success')
}

function removeSelectedSavedLocation() {
  const location = selectedSavedLocation()
  if (!location) {
    setSaveStatus('Pilih lokasi tersimpan yang ingin dipadam.', 'error')
    return
  }
  try {
    deleteSavedLocation(location.id)
    populateSavedLocations()
    setSaveStatus(`Lokasi “${location.nama}” dipadam daripada senarai tersimpan.`, 'success')
  } catch (error) {
    setSaveStatus(error instanceof Error ? error.message : 'Lokasi tidak dapat dipadam.', 'error')
  }
}

function updateCustomFields() {
  byId('custom-fields').hidden = methodSelect.value !== 'custom'
}

function readLocation() {
  const requestedZone = timezoneInput.value.trim()
  if (requestedZone && !validTimeZone(requestedZone)) {
    throw new Error('Timezone IANA tidak sah. Semak semula, contoh: Asia/Kuala_Lumpur.')
  }
  return normalizeLocation({
    presetId: presetSelect.value === 'manual' ? undefined : presetSelect.value,
    nama: byId('location-name').value.trim(),
    lat: byId('latitude').value,
    lon: byId('longitude').value,
    elev: byId('elevation').value,
    timeZone: requestedZone || undefined
  })
}

function readOptions() {
  const methodId = methodSelect.value
  const customMethod = methodId === 'custom'
  const adjustments = Object.fromEntries(
    prayerKeys.map(key => [key, document.querySelector(`[data-adjustment="${key}"]`).value])
  )
  return {
    location: readLocation(),
    date: dateInput.value,
    methodId,
    fajrAngle: customMethod ? byId('fajr-angle').value : undefined,
    ishaAngle: customMethod ? byId('isha-angle').value : undefined,
    ishaInterval: customMethod ? byId('isha-interval').value : undefined,
    madhab: byId('madhab').value,
    highLatitudeRule: byId('high-latitude-rule').value,
    polarCircleResolution: byId('polar-resolution').value,
    rounding: byId('rounding').value === 'method' ? undefined : byId('rounding').value,
    adjustments
  }
}

function makeTextElement(tag, className, text) {
  const element = document.createElement(tag)
  if (className) element.className = className
  element.textContent = text
  return element
}

function renderResult(result) {
  const location = result.location
  byId('summary').textContent = `${location.nama} · ${location.lat.toFixed(6)}, ${location.lon.toFixed(6)} · ${location.timeZone} · ${result.date} · ${result.method.label}`
  byId('engine-badge').textContent = result.engine
  byId('qibla').textContent = `${result.qibla.toFixed(1)}° dari utara`
  qiblaCoords = { lat: location.lat, lon: location.lon, nama: location.nama }
  byId('qibla-location').textContent = `Lokasi kiraan: ${location.nama}. Tukar lokasi di bahagian Lokasi jika anda berada di tempat lain.`
  qiblaCompass?.refresh()

  const grid = byId('prayer-grid')
  grid.replaceChildren()
  for (const item of result.times) {
    const card = document.createElement('article')
    card.className = 'prayer-card'
    card.dataset.prayer = item.key
    card.append(
      makeTextElement('span', 'prayer-name', item.label),
      makeTextElement('strong', 'prayer-time', item.time),
      makeTextElement('span', 'prayer-date', item.instant ? item.localDate : 'Tiada waktu — semak rule')
    )
    grid.append(card)
  }

  const details = {
    engine: result.engine,
    date: result.date,
    location,
    method: result.method,
    qiblaDegreesFromNorth: result.qibla,
    times: result.times.map(item => ({
      key: item.key,
      label: item.label,
      time: item.time,
      localDate: item.localDate,
      iso: item.iso
    })),
    disclaimer: result.disclaimer
  }
  byId('details-content').textContent = JSON.stringify(details, null, 2)
  const available = result.times.filter(item => item.instant).length
  setStatus(
    available === result.times.length
      ? 'Dikira sepenuhnya pada peranti. Semak jadual rasmi/masjid tempatan.'
      : `Dikira pada peranti, tetapi ${result.times.length - available} waktu tidak tersedia. Semak latitude/rule.`,
    available === result.times.length ? 'success' : 'error'
  )
}

function renderQiblaTable() {
  const wrap = byId('qibla-table')
  const table = document.createElement('table')
  table.className = 'qibla-table'
  const head = document.createElement('thead')
  head.innerHTML = '<tr><th scope="col">Bandar</th><th scope="col">Negara</th><th scope="col">Kiblat</th><th scope="col">Arah</th></tr>'
  const body = document.createElement('tbody')
  for (const city of PRESETS) {
    const row = document.createElement('tr')
    const bearing = qiblaBearing(city.lat, city.lon)
    const cells = [
      city.nama,
      city.country || '—',
      bearing === null ? 'Kaabah' : `${bearing.toFixed(1)}°`,
      bearing === null ? '—' : cardinalLabel(bearing)
    ]
    for (const value of cells) {
      const cell = document.createElement('td')
      cell.textContent = value
      row.append(cell)
    }
    body.append(row)
  }
  table.append(head, body)
  wrap.replaceChildren(table)
}

function calculate() {
  try {
    const result = calculatePrayerTimes(readOptions())
    currentLocation = saveLocation(result.location)
    renderResult(result)
    starsPanel?.refreshContext()
    return result
  } catch (error) {
    setStatus(error instanceof Error ? error.message : 'Kiraan gagal. Semak input.', 'error')
    return null
  }
}

function lookupTimezone(force = false) {
  try {
    const lat = Number(byId('latitude').value)
    const lon = Number(byId('longitude').value)
    const estimated = timezoneForCoordinates(lat, lon, timezoneInput.value || 'UTC')
    const shouldReplace = force || !timezoneUserEdited || !timezoneInput.value.trim()
    if (shouldReplace) {
      timezoneInput.value = estimated
      timezoneUserEdited = false
    }
    const message = shouldReplace
      ? `Timezone anggaran berdasarkan preset terdekat: ${timezoneInput.value}. Semak timezone IANA sebelum kiraan. Tiada GPS, peta atau network digunakan.`
      : `Timezone pengguna dikekalkan: ${timezoneInput.value}. Tiada GPS, peta atau network digunakan.`
    setStatus(message, 'success')
  } catch (error) {
    setStatus(error instanceof Error ? error.message : 'Timezone tidak dapat ditentukan.', 'error')
  }
}

function resetForm() {
  currentLocation = normalizeLocation(DEFAULT_LOCATION)
  setLocationFields(currentLocation)
  dateInput.value = todayStringInZone(currentLocation.timeZone)
  methodSelect.value = DEFAULT_METHOD
  byId('fajr-angle').value = '18'
  byId('isha-angle').value = '17'
  byId('isha-interval').value = '0'
  byId('madhab').value = 'shafi'
  byId('high-latitude-rule').value = 'middleofthenight'
  byId('polar-resolution').value = 'Unresolved'
  byId('rounding').value = 'method'
  for (const input of document.querySelectorAll('[data-adjustment]')) input.value = '0'
  updateCustomFields()
  calculate()
}

populatePresets()
populateSavedLocations()
populateMethods()
populateAdjustments()
setLocationFields(currentLocation)
dateInput.value = todayStringInZone(currentLocation.timeZone)
updateCustomFields()

presetSelect.addEventListener('change', () => {
  if (presetSelect.value === 'manual') {
    byId('location-name').value = 'Lokasi manual'
    setStatus('Isi latitud dan longitud manual. Tiada peta atau GPS diperlukan.', '')
    return
  }
  const location = presetLocation(presetSelect.value)
  currentLocation = location
  setLocationFields(location)
  dateInput.value = todayStringInZone(location.timeZone)
  setStatus('Bandar dipilih. Koordinat dan timezone diisi daripada data tempatan.', 'success')
})

methodSelect.addEventListener('change', updateCustomFields)
byId('lookup-timezone').addEventListener('click', () => lookupTimezone(true))
byId('save-location').addEventListener('click', saveCurrentLocation)
savedLocationSelect.addEventListener('change', loadSelectedSavedLocation)
deleteSavedButton.addEventListener('click', removeSelectedSavedLocation)
for (const id of ['location-name', 'latitude', 'longitude', 'elevation', 'timezone']) {
  byId(id).addEventListener('input', () => {
    if (id === 'timezone') timezoneUserEdited = true
    if (presetSelect.value !== 'manual') presetSelect.value = 'manual'
  })
}
for (const id of ['latitude', 'longitude']) {
  byId(id).addEventListener('change', () => {
    // Wait until focus has settled. Otherwise blur/change can rewrite the
    // timezone field just before the user starts typing in it.
    setTimeout(() => {
      if (presetSelect.value === 'manual' && document.activeElement !== timezoneInput) {
        lookupTimezone(false)
      }
    }, 0)
  })
}
form.addEventListener('submit', event => {
  event.preventDefault()
  calculate()
})
byId('reset').addEventListener('click', resetForm)

starsPanel = initStarsPanel({
  getLocation: readLocation,
  getDefaultDate: () => dateInput.value
})
initZodiacZoom()
renderQiblaTable()
qiblaCompass = initQiblaCompass({
  startButton: byId('compass-start'),
  dial: byId('compass-dial'),
  ring: byId('compass-ring'),
  arm: byId('kaaba-arm'),
  status: byId('compass-status'),
  degree: byId('qibla-degree'),
  offsetMinus: byId('offset-minus'),
  offsetPlus: byId('offset-plus'),
  offsetReset: byId('offset-reset'),
  getQiblaDeg: () => (qiblaCoords ? qiblaBearing(qiblaCoords.lat, qiblaCoords.lon) : null),
  getLocationName: () => (qiblaCoords ? qiblaCoords.nama : 'lokasi ini')
})
calculate()

if (window.location.protocol.startsWith('http') && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Service worker tidak didaftarkan:', error)
    })
  })
}
