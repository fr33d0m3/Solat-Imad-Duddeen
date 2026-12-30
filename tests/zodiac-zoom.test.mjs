import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ZOOM_MAX,
  ZOOM_MIN,
  anchorView,
  clampView,
  contentPoint,
  zoomAt,
} from '../src/zodiac-zoom.js'

test('clampView menghadkan skala antara 1 dan 4', () => {
  assert.equal(clampView({ s: 0.2, x: 0, y: 0 }, 500, 500).s, ZOOM_MIN)
  assert.equal(clampView({ s: 9, x: 0, y: 0 }, 500, 500).s, ZOOM_MAX)
})

test('clampView tidak membenarkan peta keluar dari stage', () => {
  // pada skala 2, anjakan x mesti antara 500*(1-2)=-500 dan 0
  assert.deepEqual(clampView({ s: 2, x: 120, y: -900 }, 500, 500), { s: 2, x: 0, y: -500 })
  assert.deepEqual(clampView({ s: 2, x: -900, y: 40 }, 500, 500), { s: 2, x: -500, y: 0 })
})

test('pada skala 1 peta sentiasa di tengah (x dan y = 0)', () => {
  assert.deepEqual(clampView({ s: 1, x: 30, y: -30 }, 500, 500), { s: 1, x: 0, y: 0 })
})

test('zoomAt mengekalkan titik di bawah kursor', () => {
  const v = { s: 1, x: 0, y: 0 }
  const z = zoomAt(v, 2, 200, 300, 500, 500)
  const before = contentPoint(v, 200, 300)
  const after = contentPoint(z, 200, 300)
  assert.ok(Math.abs(before.x - after.x) < 1e-9)
  assert.ok(Math.abs(before.y - after.y) < 1e-9)
})

test('zoomAt pada tepi tidak menarik peta keluar dari kotak', () => {
  const z = zoomAt({ s: 1, x: 0, y: 0 }, 3, 0, 0, 500, 500)
  assert.deepEqual(z, { s: 3, x: 0, y: 0 })
  const corner = zoomAt({ s: 1, x: 0, y: 0 }, 3, 500, 500, 500, 500)
  assert.ok(corner.x >= 500 * (1 - 3) && corner.x <= 0)
  assert.ok(corner.y >= 500 * (1 - 3) && corner.y <= 0)
})

test('zoomAt menghormati had maksimum walaupun diminta lebih', () => {
  const z = zoomAt({ s: 1, x: 0, y: 0 }, 50, 250, 250, 500, 500)
  assert.equal(z.s, ZOOM_MAX)
})

test('anchorView (cubit) mengekalkan titik tengah jari', () => {
  const start = { s: 1.5, x: -100, y: -50 }
  const mid = { x: 200, y: 180 }
  const c = contentPoint(start, mid.x, mid.y)
  const v = anchorView(2.4, c.x, c.y, mid.x, mid.y)
  const again = contentPoint(v, mid.x, mid.y)
  assert.ok(Math.abs(again.x - c.x) < 1e-9 && Math.abs(again.y - c.y) < 1e-9)
})
