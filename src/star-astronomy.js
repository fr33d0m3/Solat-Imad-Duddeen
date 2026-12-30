import * as Astronomy from './vendor/astronomy.esm.js'
import { skyObjectById } from './star-data.js'
import { formatDateInZone, formatTimeInZone, zonedDateTimeToUtc } from './time.js'

const ALLOWED_BODIES = new Set([
  'Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'
])

function prepareBody(object) {
  if (object.kind === 'body') {
    if (!ALLOWED_BODIES.has(object.body)) throw new Error(`Objek ${object.body} tidak disokong.`)
    return object.body
  }
  if (object.kind !== 'star') throw new Error('Jenis objek langit tidak sah.')
  if (object.epoch !== 'J2000') throw new Error('Koordinat bintang mesti menggunakan epoch J2000.')
  if (!Number.isFinite(object.ra) || object.ra < 0 || object.ra >= 24
    || !Number.isFinite(object.dec) || object.dec < -90 || object.dec > 90) {
    throw new Error(`Koordinat ${object.name} tidak sah.`)
  }
  const distance = Number.isFinite(object.distanceLy) && object.distanceLy >= 1
    ? object.distanceLy
    : 1000
  // Astronomy Engine exposes eight user-defined star slots. Star1 is reused
  // synchronously for each selected object; no catalog data is sent anywhere.
  Astronomy.DefineStar(Astronomy.Body.Star1, object.ra, object.dec, distance)
  return Astronomy.Body.Star1
}

function eventResult(event, timeZone) {
  if (!event) return null
  return {
    iso: event.toString(),
    date: event.date,
    localDate: formatDateInZone(event.date, timeZone),
    localTime: formatTimeInZone(event.date, timeZone)
  }
}

export function formatRaHours(value) {
  const rawSeconds = (((Number(value) % 24) + 24) % 24) * 3600
  const totalSeconds = Math.round(rawSeconds) % 86400
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds - hours * 3600) / 60)
  const seconds = totalSeconds - hours * 3600 - minutes * 60
  return `${String(hours).padStart(2, '0')}j ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`
}

export function formatDeclination(value) {
  const number = Number(value)
  const sign = number < 0 ? '−' : '+'
  const totalArcseconds = Math.round(Math.abs(number) * 3600)
  const degrees = Math.floor(totalArcseconds / 3600)
  const minutes = Math.floor((totalArcseconds - degrees * 3600) / 60)
  const seconds = totalArcseconds - degrees * 3600 - minutes * 60
  return `${sign}${String(degrees).padStart(2, '0')}° ${String(minutes).padStart(2, '0')}′ ${String(seconds).padStart(2, '0')}″`
}

export function cardinalDirection(azimuth) {
  const directions = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut']
  return directions[Math.round((((Number(azimuth) % 360) + 360) % 360) / 45) % 8]
}

/**
 * Calculate one object at a civil local date/time and find the next rise/set
 * within 24 hours. The input location must already be normalized by location.js.
 */
export function calculateSkyObject(objectOrId, { location, date, time }) {
  const object = typeof objectOrId === 'string' ? skyObjectById(objectOrId) : objectOrId
  if (!object) throw new Error('Pilih objek langit yang sah.')
  if (!location || !Number.isFinite(location.lat) || !Number.isFinite(location.lon)) {
    throw new Error('Lokasi tidak sah untuk kiraan langit.')
  }
  const timeZone = location.timeZone || 'UTC'
  const instant = zonedDateTimeToUtc(date, time, timeZone)
  const observer = new Astronomy.Observer(location.lat, location.lon, location.elev ?? 0)
  const body = prepareBody(object)

  const equatorial = Astronomy.Equator(body, instant, observer, true, true)
  const horizontal = Astronomy.Horizon(instant, observer, equatorial.ra, equatorial.dec, 'normal')
  // Positive limitDays searches forward. Direction +1/-1 selects rising/setting;
  // the library handles the horizon, refraction, and the Sun/Moon apparent limb.
  const rise = Astronomy.SearchRiseSet(body, observer, +1, instant, 1, 0)
  const set = Astronomy.SearchRiseSet(body, observer, -1, instant, 1, 0)

  return {
    object,
    location: {
      nama: location.nama,
      lat: location.lat,
      lon: location.lon,
      elev: location.elev ?? 0,
      timeZone
    },
    requestedLocal: `${date} ${time} (${timeZone})`,
    utc: instant.toISOString(),
    equatorial: {
      raHours: equatorial.ra,
      decDegrees: equatorial.dec,
      frame: 'true equator of date; topocentric'
    },
    horizontal: {
      azimuthDegrees: horizontal.azimuth,
      altitudeDegrees: horizontal.altitude,
      cardinal: cardinalDirection(horizontal.azimuth),
      refraction: 'normal'
    },
    rise: eventResult(rise, timeZone),
    set: eventResult(set, timeZone),
    method: {
      engine: 'Astronomy Engine 2.1.19',
      starEpoch: object.kind === 'star' ? 'J2000' : 'not applicable',
      riseSetWindowHours: 24,
      horizon: 'standard atmospheric refraction; no terrain or weather model',
      note: 'Anggaran untuk pemerhatian amatur; bukan navigasi kapal atau ramalan cuaca.'
    }
  }
}
