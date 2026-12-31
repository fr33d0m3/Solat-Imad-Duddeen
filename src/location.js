// Offline city presets. Coordinates are approximate city-centre references.
const city = (id, nama, country, region, lat, lon, timeZone) => ({
  id, nama, country, region, lat, lon, timeZone
})

export const PRESETS = [
  // Asia Tenggara
  city('kuala-lumpur', 'Kuala Lumpur', 'Malaysia', 'Asia Tenggara', 3.139000, 101.686900, 'Asia/Kuala_Lumpur'),
  city('singapura', 'Singapura', 'Singapura', 'Asia Tenggara', 1.352000, 103.819700, 'Asia/Singapore'),
  city('jakarta', 'Jakarta', 'Indonesia', 'Asia Tenggara', -6.200000, 106.816670, 'Asia/Jakarta'),
  city('bandung', 'Bandung', 'Indonesia', 'Asia Tenggara', -6.914744, 107.609810, 'Asia/Jakarta'),
  city('bangkok', 'Bangkok', 'Thailand', 'Asia Tenggara', 13.756331, 100.501765, 'Asia/Bangkok'),
  city('hanoi', 'Hanoi', 'Vietnam', 'Asia Tenggara', 21.027763, 105.834160, 'Asia/Ho_Chi_Minh'),
  city('ho-chi-minh', 'Ho Chi Minh City', 'Vietnam', 'Asia Tenggara', 10.823099, 106.629662, 'Asia/Ho_Chi_Minh'),
  city('manila', 'Manila', 'Filipina', 'Asia Tenggara', 14.599512, 120.984222, 'Asia/Manila'),
  city('phnom-penh', 'Phnom Penh', 'Kemboja', 'Asia Tenggara', 11.556620, 104.928341, 'Asia/Phnom_Penh'),
  city('vientiane', 'Vientiane', 'Laos', 'Asia Tenggara', 17.966106, 102.497800, 'Asia/Vientiane'),

  // Asia Selatan dan Asia Tengah
  city('delhi', 'Delhi', 'India', 'Asia Selatan', 28.613939, 77.209021, 'Asia/Kolkata'),
  city('mumbai', 'Mumbai', 'India', 'Asia Selatan', 19.076000, 72.877656, 'Asia/Kolkata'),
  city('kolkata', 'Kolkata', 'India', 'Asia Selatan', 22.572645, 88.363895, 'Asia/Kolkata'),
  city('karachi', 'Karachi', 'Pakistan', 'Asia Selatan', 24.860966, 67.001145, 'Asia/Karachi'),
  city('lahore', 'Lahore', 'Pakistan', 'Asia Selatan', 31.546260, 74.343514, 'Asia/Karachi'),
  city('dhaka', 'Dhaka', 'Bangladesh', 'Asia Selatan', 23.810332, 90.412522, 'Asia/Dhaka'),
  city('kathmandu', 'Kathmandu', 'Nepal', 'Asia Selatan', 27.717245, 85.323959, 'Asia/Kathmandu'),
  city('colombo', 'Colombo', 'Sri Lanka', 'Asia Selatan', 6.927079, 79.861244, 'Asia/Colombo'),
  city('tashkent', 'Tashkent', 'Uzbekistan', 'Asia Tengah', 41.279667, 69.249300, 'Asia/Tashkent'),

  // Asia Timur
  city('tokyo', 'Tokyo', 'Jepun', 'Asia Timur', 35.676192, 139.650474, 'Asia/Tokyo'),
  city('osaka', 'Osaka', 'Jepun', 'Asia Timur', 34.693737, 135.502165, 'Asia/Tokyo'),
  city('seoul', 'Seoul', 'Korea Selatan', 'Asia Timur', 37.566535, 126.977969, 'Asia/Seoul'),
  city('beijing', 'Beijing', 'China', 'Asia Timur', 39.904200, 116.407400, 'Asia/Shanghai'),
  city('shanghai', 'Shanghai', 'China', 'Asia Timur', 31.230416, 121.473701, 'Asia/Shanghai'),
  city('hong-kong', 'Hong Kong', 'Hong Kong', 'Asia Timur', 22.396428, 114.109497, 'Asia/Hong_Kong'),
  city('taipei', 'Taipei', 'Taiwan', 'Asia Timur', 25.033976, 121.564498, 'Asia/Taipei'),

  // Timur Tengah
  city('sanaa', "Sana'a", 'Yemen', 'Timur Tengah', 15.369445, 44.191007, 'Asia/Aden'),
  city('aden', 'Aden', 'Yemen', 'Timur Tengah', 12.785500, 45.018700, 'Asia/Aden'),
  city('riyadh', 'Riyadh', '', 'Timur Tengah', 24.713539, 46.675385, 'Asia/Riyadh'),
  city('jeddah', 'Jeddah', '', 'Timur Tengah', 21.489130, 39.186250, 'Asia/Riyadh'),
  city('makkah', 'Makkah', '', 'Timur Tengah', 21.422487, 39.826168, 'Asia/Riyadh'),
  city('madinah', 'Madinah', '', 'Timur Tengah', 24.468904, 39.612225, 'Asia/Riyadh'),
  // Mosque presets requested for the offline location list.
  city('masjidil-haram', 'Masjidil Haram', '', 'Timur Tengah', 21.422487, 39.826168, 'Asia/Riyadh'),
  // Main prayer hall reference: https://en.wikipedia.org/wiki/Al-Aqsa_Mosque
  city('masjidil-aqsa', 'Masjidil Aqsa', '', 'Timur Tengah', 31.776110, 35.235830, 'Asia/Jerusalem'),
  city('masjid-nabawi', 'Masjid Nabawi', '', 'Timur Tengah', 24.468904, 39.612225, 'Asia/Riyadh'),
  city('dubai', 'Dubai', 'UAE', 'Timur Tengah', 25.204850, 55.270790, 'Asia/Dubai'),
  city('abu-dhabi', 'Abu Dhabi', 'UAE', 'Timur Tengah', 24.453659, 54.377250, 'Asia/Dubai'),
  city('doha', 'Doha', 'Qatar', 'Timur Tengah', 25.285447, 51.530930, 'Asia/Qatar'),
  city('kuwait-city', 'Kuwait City', 'Kuwait', 'Timur Tengah', 29.366528, 47.978330, 'Asia/Kuwait'),
  city('manama', 'Manama', 'Bahrain', 'Timur Tengah', 26.228516, 50.586051, 'Asia/Bahrain'),
  city('muscat', 'Muscat', 'Oman', 'Timur Tengah', 23.588058, 58.403946, 'Asia/Muscat'),
  city('amman', 'Amman', 'Jordan', 'Timur Tengah', 31.949438, 35.930359, 'Asia/Amman'),
  city('beirut', 'Beirut', 'Lebanon', 'Timur Tengah', 33.893788, 35.501840, 'Asia/Beirut'),
  city('baghdad', 'Baghdad', 'Iraq', 'Timur Tengah', 33.315241, 44.366070, 'Asia/Baghdad'),
  city('tehran', 'Tehran', 'Iran', 'Timur Tengah', 35.689198, 51.388973, 'Asia/Tehran'),

  // Afrika
  city('cairo', 'Kaherah', 'Mesir', 'Afrika', 30.044420, 31.235712, 'Africa/Cairo'),
  city('alexandria', 'Alexandria', 'Mesir', 'Afrika', 31.200526, 29.918476, 'Africa/Cairo'),
  city('khartoum', 'Khartoum', 'Sudan', 'Afrika', 15.500654, 32.539832, 'Africa/Khartoum'),
  city('lagos', 'Lagos', 'Nigeria', 'Afrika', 6.524379, 3.379206, 'Africa/Lagos'),
  city('abuja', 'Abuja', 'Nigeria', 'Afrika', 9.057273, 7.491302, 'Africa/Lagos'),
  city('accra', 'Accra', 'Ghana', 'Afrika', 5.603717, -0.162863, 'Africa/Accra'),
  city('dakar', 'Dakar', 'Senegal', 'Afrika', 14.716677, -17.467686, 'Africa/Dakar'),
  city('nairobi', 'Nairobi', 'Kenya', 'Afrika', -1.286389, 36.817223, 'Africa/Nairobi'),
  city('mombasa', 'Mombasa', 'Kenya', 'Afrika', -4.043461, 39.668198, 'Africa/Nairobi'),
  city('addis-ababa', 'Addis Ababa', 'Ethiopia', 'Afrika', 9.032000, 38.764000, 'Africa/Addis_Ababa'),
  city('johannesburg', 'Johannesburg', 'Afrika Selatan', 'Afrika', -26.204103, 28.054703, 'Africa/Johannesburg'),
  city('cape-town', 'Cape Town', 'Afrika Selatan', 'Afrika', -33.924869, 18.424055, 'Africa/Johannesburg'),
  city('casablanca', 'Casablanca', 'Maghribi', 'Afrika', 33.573184, -7.581464, 'Africa/Casablanca'),
  city('algiers', 'Algiers', 'Algeria', 'Afrika', 36.753600, 3.058080, 'Africa/Algiers'),
  city('tunis', 'Tunis', 'Tunisia', 'Afrika', 36.806380, 10.181764, 'Africa/Tunis'),
  city('kigali', 'Kigali', 'Rwanda', 'Afrika', -1.944198, 30.059352, 'Africa/Kigali'),

  // Eropah
  city('london', 'London', 'United Kingdom', 'Eropah', 51.507351, -0.127758, 'Europe/London'),
  city('manchester', 'Manchester', 'United Kingdom', 'Eropah', 53.480759, -2.242631, 'Europe/London'),
  city('paris', 'Paris', 'Perancis', 'Eropah', 48.856614, 2.352222, 'Europe/Paris'),
  city('berlin', 'Berlin', 'Jerman', 'Eropah', 52.520008, 13.405010, 'Europe/Berlin'),
  city('madrid', 'Madrid', 'Sepanyol', 'Eropah', 40.416775, -3.703790, 'Europe/Madrid'),
  city('rome', 'Rome', 'Itali', 'Eropah', 41.902783, 12.496366, 'Europe/Rome'),
  city('amsterdam', 'Amsterdam', 'Belanda', 'Eropah', 52.370216, 4.895168, 'Europe/Amsterdam'),
  city('brussels', 'Brussels', 'Belgium', 'Eropah', 50.850340, 4.351720, 'Europe/Brussels'),
  city('vienna', 'Vienna', 'Austria', 'Eropah', 48.208174, 16.373819, 'Europe/Vienna'),
  city('stockholm', 'Stockholm', 'Sweden', 'Eropah', 59.329323, 18.068581, 'Europe/Stockholm'),
  city('oslo', 'Oslo', 'Norway', 'Eropah', 59.913869, 10.752245, 'Europe/Oslo'),
  city('copenhagen', 'Copenhagen', 'Denmark', 'Eropah', 55.676098, 12.568337, 'Europe/Copenhagen'),
  city('moscow', 'Moscow', 'Rusia', 'Eropah', 55.755820, 37.617300, 'Europe/Moscow'),
  city('kyiv', 'Kyiv', 'Ukraine', 'Eropah', 50.450100, 30.523400, 'Europe/Kyiv'),
  city('warsaw', 'Warsaw', 'Poland', 'Eropah', 52.229676, 21.012229, 'Europe/Warsaw'),
  city('athens', 'Athens', 'Greece', 'Eropah', 37.983810, 23.727539, 'Europe/Athens'),
  city('zurich', 'Zurich', 'Switzerland', 'Eropah', 47.376887, 8.541694, 'Europe/Zurich'),
  city('istanbul', 'Istanbul', 'Turki', 'Eropah', 41.008238, 28.978359, 'Europe/Istanbul'),
  city('ankara', 'Ankara', 'Turki', 'Eropah', 39.933635, 32.859740, 'Europe/Istanbul'),

  // Amerika
  city('new-york', 'New York', 'Amerika Syarikat', 'Amerika', 40.712800, -74.006000, 'America/New_York'),
  city('los-angeles', 'Los Angeles', 'Amerika Syarikat', 'Amerika', 34.052234, -118.243680, 'America/Los_Angeles'),
  city('chicago', 'Chicago', 'Amerika Syarikat', 'Amerika', 41.878114, -87.629798, 'America/Chicago'),
  city('houston', 'Houston', 'Amerika Syarikat', 'Amerika', 29.760427, -95.369804, 'America/Chicago'),
  city('toronto', 'Toronto', 'Kanada', 'Amerika', 43.653220, -79.383300, 'America/Toronto'),
  city('vancouver', 'Vancouver', 'Kanada', 'Amerika', 49.282730, -123.120750, 'America/Vancouver'),
  city('montreal', 'Montreal', 'Kanada', 'Amerika', 45.501689, -73.567250, 'America/Toronto'),
  city('mexico-city', 'Mexico City', 'Mexico', 'Amerika', 19.432608, -99.133209, 'America/Mexico_City'),
  city('sao-paulo', 'Sao Paulo', 'Brazil', 'Amerika', -23.550520, -46.633309, 'America/Sao_Paulo'),
  city('rio-de-janeiro', 'Rio de Janeiro', 'Brazil', 'Amerika', -22.906847, -43.172897, 'America/Sao_Paulo'),
  city('buenos-aires', 'Buenos Aires', 'Argentina', 'Amerika', -34.603722, -58.381592, 'America/Argentina/Buenos_Aires'),
  city('lima', 'Lima', 'Peru', 'Amerika', -12.046374, -77.042793, 'America/Lima'),
  city('bogota', 'Bogota', 'Colombia', 'Amerika', 4.710989, -74.072092, 'America/Bogota'),
  city('santiago', 'Santiago', 'Chile', 'Amerika', -33.448889, -70.669265, 'America/Santiago'),

  // Oceania
  city('sydney', 'Sydney', 'Australia', 'Oceania', -33.868820, 151.209290, 'Australia/Sydney'),
  city('melbourne', 'Melbourne', 'Australia', 'Oceania', -37.813630, 144.955330, 'Australia/Melbourne'),
  city('brisbane', 'Brisbane', 'Australia', 'Oceania', -27.469770, 153.028100, 'Australia/Brisbane'),
  city('perth', 'Perth', 'Australia', 'Oceania', -31.950527, 115.860500, 'Australia/Perth'),
  city('auckland', 'Auckland', 'New Zealand', 'Oceania', -36.848461, 174.763340, 'Pacific/Auckland'),
  city('wellington', 'Wellington', 'New Zealand', 'Oceania', -41.286637, 174.776400, 'Pacific/Auckland'),
  city('suva', 'Suva', 'Fiji', 'Oceania', -18.141358, 178.449180, 'Pacific/Fiji')
]

export const DEFAULT_LOCATION = Object.freeze({
  presetId: 'kuala-lumpur',
  nama: 'Kuala Lumpur',
  lat: 3.139000,
  lon: 101.686900,
  elev: null,
  timeZone: 'Asia/Kuala_Lumpur'
})

const STORAGE_KEY = 'solat-offline.location.v1'

export function validTimeZone(value) {
  if (!value || typeof value !== 'string') return false
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value }).format()
    return true
  } catch {
    return false
  }
}

/** Approximate offline timezone lookup using the nearest preset city. */
export function timezoneForCoordinates(lat, lon, fallback = 'UTC') {
  const latitude = Number(lat)
  const longitude = Number(lon)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return fallback
  let nearest = null
  let best = Infinity
  for (const preset of PRESETS) {
    const dLat = preset.lat - latitude
    const dLon = preset.lon - longitude
    const distance = dLat * dLat + dLon * dLon
    if (distance < best) {
      best = distance
      nearest = preset
    }
  }
  return nearest?.timeZone || fallback
}

export function normalizeLocation(input = {}) {
  const source = input || {}
  const preset = PRESETS.find(item => item.id === source.presetId)
  const lat = Number(source.lat ?? preset?.lat)
  const lon = Number(source.lon ?? preset?.lon)
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('Latitud dan longitud mesti berangka.')
  }
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    throw new Error('Koordinat tidak sah. Latitud -90 hingga 90; longitud -180 hingga 180.')
  }
  const rawElevation = source.elev
  const elev = rawElevation === undefined || rawElevation === null || rawElevation === ''
    ? (preset?.elev ?? null)
    : Number(rawElevation)
  if (elev !== null && !Number.isFinite(elev)) {
    throw new Error('Elevasi mesti berangka atau dikosongkan.')
  }
  const timeZone = String(source.timeZone || preset?.timeZone || timezoneForCoordinates(lat, lon, 'UTC')).trim()
  if (!validTimeZone(timeZone)) {
    throw new Error('Timezone IANA tidak sah. Semak semula, contoh: Asia/Kuala_Lumpur.')
  }
  const nama = String(source.nama || preset?.nama || 'Lokasi manual').trim() || 'Lokasi manual'
  return {
    presetId: preset?.id || 'manual',
    nama,
    lat,
    lon,
    elev,
    timeZone
  }
}

export function presetLocation(id) {
  const preset = PRESETS.find(item => item.id === id)
  if (!preset) throw new Error('Bandar yang dipilih tidak dijumpai dalam data offline.')
  return normalizeLocation({ ...preset, presetId: preset.id })
}

export function loadLocation() {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (!raw) return normalizeLocation(DEFAULT_LOCATION)
    return normalizeLocation(JSON.parse(raw))
  } catch {
    return normalizeLocation(DEFAULT_LOCATION)
  }
}

export function saveLocation(location) {
  const normalized = normalizeLocation(location)
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(normalized))
  } catch {
    // The app still works when storage is blocked (for example, file:// preview).
  }
  return normalized
}

const SAVED_STORAGE_KEY = 'solat-offline.saved-locations.v1'

function newSavedId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/** A named, manually entered location saved only in this device's localStorage. */
export function normalizeSavedLocation(input = {}) {
  const source = input || {}
  const nama = String(source.nama || '').trim()
  if (!nama) throw new Error('Nama lokasi sendiri diperlukan.')
  const location = normalizeLocation({
    ...source,
    presetId: undefined,
    nama
  })
  const id = String(source.id || '').trim() || newSavedId()
  return { ...location, id }
}

export function loadSavedLocations() {
  try {
    const raw = globalThis.localStorage?.getItem(SAVED_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap(item => {
      if (!item || typeof item.id !== 'string' || !item.id.trim()) return []
      try {
        return [normalizeSavedLocation(item)]
      } catch {
        return []
      }
    })
  } catch {
    return []
  }
}

function persistSavedLocations(locations) {
  if (!globalThis.localStorage) {
    throw new Error('Penyimpanan tempatan tidak tersedia pada peranti ini.')
  }
  try {
    globalThis.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(locations))
  } catch {
    throw new Error('Lokasi tidak dapat disimpan. Semak penyimpanan tempatan peranti.')
  }
  return locations
}

export function saveSavedLocation(input) {
  const location = normalizeSavedLocation(input)
  const locations = loadSavedLocations()
  const index = locations.findIndex(item => item.id === location.id)
  if (index === -1) locations.push(location)
  else locations[index] = location
  persistSavedLocations(locations)
  return location
}

export function deleteSavedLocation(id) {
  const locations = loadSavedLocations().filter(item => item.id !== id)
  persistSavedLocations(locations)
  return locations
}
