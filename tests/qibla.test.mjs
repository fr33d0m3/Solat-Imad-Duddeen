import test from 'node:test'
import assert from 'node:assert/strict'
import { Coordinates, Qibla } from '../src/vendor/adhan.esm.min.js'
import { PRESETS } from '../src/location.js'
import {
  KAABA,
  arrowRotation,
  cardinalLabel,
  distanceToKaabaKm,
  dialRotation,
  headingFromOrientation,
  kaabaScreenAngle,
  qiblaBearing
} from '../src/qibla.js'

test('Kuala Lumpur sepadan dengan julat Malaysia 291–293°', () => {
  const bearing = qiblaBearing(3.139, 101.6869)
  assert.ok(bearing > 291 && bearing < 293, `dapat ${bearing}`)
})

test('pengiraan sepadan dengan adhan untuk semua bandar preset (±0.01°)', () => {
  assert.equal(PRESETS.length, 101)
  for (const city of PRESETS) {
    const mine = qiblaBearing(city.lat, city.lon)
    if (mine === null) {
      assert.ok(distanceToKaabaKm(city.lat, city.lon) < 1, `${city.id} null tanpa berada di Kaabah`)
      continue
    }
    const reference = Qibla(new Coordinates(city.lat, city.lon))
    const diff = Math.abs(((mine - reference + 540) % 360) - 180)
    assert.ok(diff < 0.01, `${city.id}: ${mine} vs adhan ${reference}`)
  }
})

test('lokasi di Kaabah tidak mempunyai sudut kiblat', () => {
  assert.equal(qiblaBearing(KAABA.lat, KAABA.lon), null)
  assert.equal(qiblaBearing(21.422487, 39.826168), null)
})

test('nilai tidak sah ditolak', () => {
  assert.equal(qiblaBearing(Number.NaN, 10), null)
  assert.equal(qiblaBearing(10, undefined), null)
})

test('label arah 8 penjuru ikut sempadan 45°', () => {
  assert.equal(cardinalLabel(0), 'U')
  assert.equal(cardinalLabel(359), 'U')
  assert.equal(cardinalLabel(30), 'TL')
  assert.equal(cardinalLabel(90), 'T')
  assert.equal(cardinalLabel(180), 'S')
  assert.equal(cardinalLabel(270), 'B')
  assert.equal(cardinalLabel(292.5), 'BL')
})

test('putaran anak panah ialah kiblat tolak hala telefon', () => {
  assert.equal(arrowRotation(292.5, 0), 292.5)
  assert.equal(arrowRotation(10, 350), 20)
  assert.equal(arrowRotation(0, 10), 350)
  assert.equal(arrowRotation(90, 90), 0)
})

test('hala telefon: webkitCompassHeading diutamakan', () => {
  assert.equal(headingFromOrientation({ webkitCompassHeading: 123, alpha: 10, absolute: true }), 123)
})

test('hala telefon: alpha mutlak ditukar kepada arah jam', () => {
  assert.equal(headingFromOrientation({ alpha: 90, absolute: true }), 270)
  assert.equal(headingFromOrientation({ alpha: 0, absolute: true }), 0)
})

test('hala telefon: tiada sensor mutlak mengembalikan null', () => {
  assert.equal(headingFromOrientation({ alpha: 90, absolute: false }), null)
  assert.equal(headingFromOrientation(null), null)
})

test('dail: cincin utara berputar ikut hala dan pembetulan manual', () => {
  assert.equal(dialRotation(0, 0), 0)
  assert.equal(dialRotation(90, 0), 270)
  assert.equal(dialRotation(10, 5), 355)
  assert.equal(dialRotation(0, -3), 357)
})

test('ikon Kaabah di atas (0) apabila telefon menghadap kiblat', () => {
  const q = qiblaBearing(3.139, 101.6869) // 292.5
  const heading = q
  const rot = dialRotation(heading, 0)
  assert.ok(Math.abs(kaabaScreenAngle(q, rot)) < 0.01)
})

import { tiltCompensatedHeading } from '../src/qibla.js'

test('tilt-compensated heading sama dengan alpha apabila telefon rata', () => {
  assert.ok(Math.abs(tiltCompensatedHeading(90, 0, 0) - 270) < 0.01)
  assert.ok(Math.abs(tiltCompensatedHeading(0, 0, 0) - 0) < 0.01)
  assert.ok(Math.abs(tiltCompensatedHeading(270, 0, 0) - 90) < 0.01)
})

test('tilt-compensated heading kekal betul apabila telefon condong ke hadapan', () => {
  // Telefon tegak (beta 90) menghala utara (alpha 0): hala mesti tetap 0 (± beberapa darjah)
  const h = tiltCompensatedHeading(0, 90, 0)
  const diff = Math.min(Math.abs(h - 0), 360 - Math.abs(h - 0))
  assert.ok(diff < 1, `dapat ${h}`)
})

test('headingFromOrientation guna tilt bila beta/gamma ada, dan abaikan peristiwa relatif', () => {
  assert.equal(headingFromOrientation({ alpha: 0, beta: 0, gamma: 0, absolute: false }, 0), null)
  const h = headingFromOrientation({ alpha: 90, beta: 0, gamma: 0, absolute: true }, 0)
  assert.ok(Math.abs(h - 270) < 0.01)
})
