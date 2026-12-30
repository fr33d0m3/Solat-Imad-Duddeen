import test from 'node:test'
import assert from 'node:assert/strict'

import {
  BURUJ_12,
  CLASSICAL_OBJECTS,
  SKY_OBJECTS,
  STAR_CATALOG,
  skyObjectById
} from '../src/star-data.js'
import {
  calculateSkyObject,
  formatDeclination,
  formatRaHours
} from '../src/star-astronomy.js'
import {
  addDaysToDateString,
  timeStringInZone,
  zonedDateTimeToUtc
} from '../src/time.js'
import { calculatePrayerTimes } from '../src/prayer.js'

const kualaLumpur = {
  presetId: 'kuala-lumpur',
  nama: 'Kuala Lumpur',
  lat: 3.139,
  lon: 101.6869,
  elev: 0,
  timeZone: 'Asia/Kuala_Lumpur'
}

const calculate = (id, location = kualaLumpur, date = '2026-11-13', time = '20:00') =>
  calculateSkyObject(id, { location, date, time })

test('catalog has 12 distinct zodiac entries and valid representative stars', () => {
  assert.equal(BURUJ_12.length, 12)
  assert.equal(new Set(BURUJ_12.map(item => item.id)).size, 12)
  assert.equal(new Set(SKY_OBJECTS.map(item => item.id)).size, SKY_OBJECTS.length)
  assert.equal(CLASSICAL_OBJECTS.filter(item => item.group === 'classical').length, 7)
  assert.equal(STAR_CATALOG.length, 34)
  for (const item of BURUJ_12) {
    const star = skyObjectById(item.starId)
    assert.ok(star, `${item.id} has a representative star`)
    assert.equal(star.group, 'zodiac')
    assert.equal(star.burujId, item.id)
  }
  for (const star of STAR_CATALOG) {
    assert.ok(star.ra >= 0 && star.ra < 24)
    assert.ok(star.dec >= -90 && star.dec <= 90)
    assert.equal(star.epoch, 'J2000')
    assert.ok(star.sourceId.startsWith('HYG '))
  }
})

test('civil local time converts to UTC and handles DST fold/gap explicitly', () => {
  assert.equal(
    zonedDateTimeToUtc('2026-11-13', '20:00', 'Asia/Kuala_Lumpur').toISOString(),
    '2026-11-13T12:00:00.000Z'
  )
  // The repeated 01:30 in New York on 2026-11-01 chooses the earlier EDT instant.
  assert.equal(
    zonedDateTimeToUtc('2026-11-01', '01:30', 'America/New_York').toISOString(),
    '2026-11-01T05:30:00.000Z'
  )
  assert.throws(
    () => zonedDateTimeToUtc('2026-03-08', '02:30', 'America/New_York'),
    /tidak wujud/
  )
  assert.throws(() => zonedDateTimeToUtc('2026-02-30', '20:00', 'UTC'), /tidak sah/)
  assert.equal(addDaysToDateString('2026-12-31', 1), '2027-01-01')
  assert.equal(timeStringInZone(new Date('2026-11-13T12:00:00Z'), 'Asia/Kuala_Lumpur'), '20:00')
})

test('all 43 sky objects calculate finite horizontal positions offline', () => {
  for (const object of SKY_OBJECTS) {
    const result = calculate(object.id)
    assert.ok(Number.isFinite(result.horizontal.altitudeDegrees), object.id)
    assert.ok(Number.isFinite(result.horizontal.azimuthDegrees), object.id)
    assert.ok(result.equatorial.raHours >= 0 && result.equatorial.raHours < 24, object.id)
    assert.ok(result.equatorial.decDegrees >= -90 && result.equatorial.decDegrees <= 90, object.id)
  }
})

test('Sirius fixture has stable position and next rise/set events', () => {
  const result = calculate('star-sirius')
  assert.ok(Math.abs(result.horizontal.altitudeDegrees - (-36.1254)) < 0.01)
  assert.ok(Math.abs(result.horizontal.azimuthDegrees - 108.5627) < 0.01)
  assert.match(result.rise.iso, /^2026-11-13T14:30:/)
  assert.match(result.set.iso, /^2026-11-14T02:25:/)
  assert.equal(result.object.epoch, 'J2000')
  assert.match(result.method.note, /bukan navigasi kapal/)
})

test('polar objects report no event instead of inventing a rise/set', () => {
  const northPole = { ...kualaLumpur, nama: 'North Pole', lat: 89.9, lon: 0, timeZone: 'UTC' }
  assert.equal(calculate('body-sun', northPole).rise, null)
  assert.equal(calculate('body-sun', northPole).set, null)
  assert.equal(calculate('star-polaris', northPole).rise, null)
  assert.equal(calculate('star-polaris', northPole).set, null)
})

test('coordinate formatting does not emit rounded 60 seconds', () => {
  assert.equal(formatRaHours(23.999999), '00j 00m 00s')
  assert.doesNotMatch(formatDeclination(12.9999999), /60″/)
  assert.equal(formatDeclination(12.9999999), '+13° 00′ 00″')
})

test('existing prayer calculation regression remains unchanged', () => {
  const result = calculatePrayerTimes({
    location: {
      presetId: 'london', nama: 'London', lat: 51.507351, lon: -0.127758,
      elev: null, timeZone: 'Europe/London'
    },
    date: '2026-11-13',
    methodId: 'singapore'
  })
  assert.deepEqual(result.times.map(item => item.time), ['05:06', '07:15', '11:46', '13:50', '16:14', '18:11'])
  assert.ok(Math.abs(result.qibla - 118.9872) < 0.001)
})

test('invalid object and invalid local input fail clearly', () => {
  assert.throws(() => calculate('not-an-object'), /Pilih objek/)
  assert.throws(() => calculate('star-sirius', kualaLumpur, '2026-11-13', '25:00'), /tidak sah/)
})
