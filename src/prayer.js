import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Qibla,
  Madhab,
  HighLatitudeRule,
  PolarCircleResolution,
  Rounding
} from './vendor/adhan.esm.min.js'
import { normalizeLocation } from './location.js'
import { formatDateInZone, formatTimeInZone } from './time.js'

export const DEFAULT_METHOD = 'singapore'

export const PRAYER_LABELS = Object.freeze({
  fajr: 'Fajr',
  sunrise: 'Syuruk',
  dhuhr: 'Zohor',
  asr: 'Asar',
  maghrib: 'Maghrib',
  isha: 'Isyak'
})

const METHOD_DEFINITIONS = [
  { id: 'singapore', label: 'Singapura / Malaysia / Indonesia (20°/18°)', create: CalculationMethod.Singapore },
  { id: 'muslim-world-league', label: 'Muslim World League (18°/17°)', create: CalculationMethod.MuslimWorldLeague },
  { id: 'egyptian', label: 'Mesir (19.5°/17.5°)', create: CalculationMethod.Egyptian },
  { id: 'karachi', label: 'Karachi (18°/18°)', create: CalculationMethod.Karachi },
  { id: 'umm-al-qura', label: 'Umm al-Qura (18.5°, Isyak +90 min)', create: CalculationMethod.UmmAlQura },
  { id: 'dubai', label: 'Dubai (18.2°/18.2°)', create: CalculationMethod.Dubai },
  { id: 'qatar', label: 'Qatar (18°, Isyak +90 min)', create: CalculationMethod.Qatar },
  { id: 'kuwait', label: 'Kuwait (18°/17.5°)', create: CalculationMethod.Kuwait },
  { id: 'turkey', label: 'Turki / Diyanet (anggaran)', create: CalculationMethod.Turkey },
  { id: 'tehran', label: 'Tehran (17.7°/14°, Maghrib 4.5°)', create: CalculationMethod.Tehran },
  { id: 'north-america', label: 'Amerika Utara / ISNA (15°/15°)', create: CalculationMethod.NorthAmerica },
  { id: 'moonsighting', label: 'Moonsighting Committee (18°/18°)', create: CalculationMethod.MoonsightingCommittee },
  { id: 'custom', label: 'Custom / sudut sendiri', create: CalculationMethod.Other }
]

export const METHODS = METHOD_DEFINITIONS.map(({ id, label }) => ({ id, label }))

const HIGH_LATITUDE_RULES = {
  middleofthenight: HighLatitudeRule.MiddleOfTheNight,
  seventhofthenight: HighLatitudeRule.SeventhOfTheNight,
  twilightangle: HighLatitudeRule.TwilightAngle
}

const POLAR_RULES = {
  Unresolved: PolarCircleResolution.Unresolved,
  AqrabYaum: PolarCircleResolution.AqrabYaum,
  AqrabBalad: PolarCircleResolution.AqrabBalad
}

const ROUNDING_RULES = {
  nearest: Rounding.Nearest,
  up: Rounding.Up,
  none: Rounding.None
}

function numberValue(value, fallback, label) {
  if (value === undefined || value === null || value === '') return fallback
  const number = Number(value)
  if (!Number.isFinite(number)) throw new Error(`${label} mesti berangka.`)
  return number
}

function dateForCalculation(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''))
  if (!match) throw new Error('Tarikh Gregorian tidak sah.')
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  // Adhan uses the date's year/month/day. Local noon keeps those components
  // stable regardless of the device timezone; display always uses city zone.
  const date = new Date(year, month - 1, day, 12, 0, 0, 0)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new Error('Tarikh Gregorian tidak sah.')
  }
  return date
}

function validDate(value) {
  return value instanceof Date && !Number.isNaN(value.getTime())
}

function prayerItem(key, value, timeZone) {
  const valid = validDate(value)
  const iso = valid ? value.toISOString() : null
  return {
    key,
    label: PRAYER_LABELS[key],
    time: valid ? formatTimeInZone(value, timeZone) : '—',
    instant: iso,
    iso,
    localDate: valid ? formatDateInZone(value, timeZone) : 'Tiada waktu — semak rule'
  }
}

export function calculatePrayerTimes(options) {
  const location = normalizeLocation(options?.location)
  const definition = METHOD_DEFINITIONS.find(item => item.id === (options?.methodId || DEFAULT_METHOD))
  if (!definition) throw new Error('Method pengiraan tidak dijumpai.')

  const params = definition.create()
  if (definition.id === 'custom') {
    params.fajrAngle = numberValue(options.fajrAngle, 18, 'Sudut Fajr')
    params.ishaAngle = numberValue(options.ishaAngle, 17, 'Sudut Isyak')
    params.ishaInterval = numberValue(options.ishaInterval, 0, 'Isha interval')
    if (params.fajrAngle < 0 || params.fajrAngle > 90 || params.ishaAngle < 0 || params.ishaAngle > 90) {
      throw new Error('Sudut Fajr/Isyak mesti antara 0 dan 90 darjah.')
    }
    if (params.ishaInterval < 0 || params.ishaInterval > 240) {
      throw new Error('Isha interval mesti antara 0 dan 240 minit.')
    }
  }

  params.madhab = options?.madhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi
  const highLatitudeRule = HIGH_LATITUDE_RULES[options?.highLatitudeRule || 'middleofthenight']
  if (!highLatitudeRule) throw new Error('Rule latitude tinggi tidak sah.')
  params.highLatitudeRule = highLatitudeRule
  const polarRule = POLAR_RULES[options?.polarCircleResolution || 'Unresolved']
  if (!polarRule) throw new Error('Polar circle resolution tidak sah.')
  params.polarCircleResolution = polarRule
  if (options?.rounding) {
    const rounding = ROUNDING_RULES[options.rounding]
    if (!rounding) throw new Error('Pilihan pembundaran tidak sah.')
    params.rounding = rounding
  }
  params.adjustments = Object.fromEntries(
    Object.keys(PRAYER_LABELS).map(key => [key, numberValue(options?.adjustments?.[key], 0, `Pelarasan ${key}`)])
  )

  const coordinates = new Coordinates(location.lat, location.lon)
  const times = new PrayerTimes(coordinates, dateForCalculation(options?.date), params)
  const qibla = Qibla(coordinates)

  return {
    location,
    date: options.date,
    method: { id: definition.id, label: definition.label },
    engine: 'adhan 4.4.6',
    qibla,
    times: [
      prayerItem('fajr', times.fajr, location.timeZone),
      prayerItem('sunrise', times.sunrise, location.timeZone),
      prayerItem('dhuhr', times.dhuhr, location.timeZone),
      prayerItem('asr', times.asr, location.timeZone),
      prayerItem('maghrib', times.maghrib, location.timeZone),
      prayerItem('isha', times.isha, location.timeZone)
    ],
    disclaimer: 'Hisab astronomi/anggaran pada peranti. Semak jadual rasmi JAKIM atau masjid tempatan sebelum digunakan.'
  }
}
