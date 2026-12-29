// Zum dan alih untuk peta 12 buruj (.zodiac-map).
// Fungsi matematik di bahagian atas adalah tulen (tanpa DOM) supaya boleh diuji.
// Pandangan ialah { s, x, y }: skala s, dan anjakan x, y dalam piksel stage.

export const ZOOM_MIN = 1
export const ZOOM_MAX = 4
export const ZOOM_STEP = 1.5
const DOUBLE_TAP_ZOOM = 2.5

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

// Hadkan skala dan pastikan peta tidak keluar dari kotak stage.
export function clampView(view, width, height) {
  const s = clamp(view.s, ZOOM_MIN, ZOOM_MAX)
  const x = clamp(view.x, width * (1 - s), 0)
  const y = clamp(view.y, height * (1 - s), 0)
  return { s, x, y }
}

// Pandangan baharu dengan titik kandungan di bawah (px, py) kekal di situ.
// Dipakai untuk zum tatal, cubit dan dwi-klik.
export function zoomAt(view, newS, px, py, width, height) {
  const s = clamp(newS, ZOOM_MIN, ZOOM_MAX)
  const cx = (px - view.x) / view.s
  const cy = (py - view.y) / view.s
  return clampView({ s, x: px - cx * s, y: py - cy * s }, width, height)
}

// Kandungan (cx, cy) diletakkan semula di (px, py) pada skala s.
// Dipakai semasa cubit: titik tengah jari boleh bergerak sambil zum berubah.
export function anchorView(s, cx, cy, px, py) {
  return { s, x: px - cx * s, y: py - cy * s }
}

// Nilai kandungan di bawah titik stage (px, py) untuk pandangan tertentu.
export function contentPoint(view, px, py) {
  return { x: (px - view.x) / view.s, y: (py - view.y) / view.s }
}

const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function initZodiacZoom(doc = globalThis.document) {
  const figure = doc?.querySelector('.zodiac-map')
  const svg = figure?.querySelector('.zodiac-svg')
  if (!svg || figure.dataset.zoomReady) return null
  figure.dataset.zoomReady = '1'

  const stage = doc.createElement('div')
  stage.className = 'zodiac-stage'
  stage.tabIndex = 0
  stage.setAttribute('role', 'region')
  stage.setAttribute('aria-label', 'Peta buruj boleh di-zum. Gunakan butang + dan −, atau tekan + dan − pada papan kekunci.')
  svg.before(stage)
  stage.append(svg)

  const bar = doc.createElement('div')
  bar.className = 'zodiac-zoom-bar'
  bar.innerHTML =
    '<button type="button" data-act="out" aria-label="Zum keluar">−</button>' +
    '<button type="button" data-act="reset" aria-label="Set semula zum">100%</button>' +
    '<button type="button" data-act="in" aria-label="Zum masuk">+</button>' +
    '<span class="zodiac-zoom-hint">Tatal dengan Ctrl atau cubit untuk zum · seret untuk alih · dwi-klik untuk zum</span>'
  stage.after(bar)
  const btn = act => bar.querySelector(`[data-act="${act}"]`)

  let target = { s: 1, x: 0, y: 0 }
  let current = { ...target }
  let frame = 0
  const size = () => ({ w: stage.clientWidth, h: stage.clientHeight })
  const local = e => {
    const r = stage.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function paint() {
    frame = 0
    const k = reducedMotion() ? 1 : 0.22
    current = {
      s: current.s + (target.s - current.s) * k,
      x: current.x + (target.x - current.x) * k,
      y: current.y + (target.y - current.y) * k,
    }
    const settled =
      Math.abs(current.s - target.s) < 0.0005 &&
      Math.abs(current.x - target.x) < 0.2 &&
      Math.abs(current.y - target.y) < 0.2
    if (settled) current = { ...target }
    svg.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px) scale(${current.s.toFixed(4)})`
    if (!settled) frame = requestAnimationFrame(paint)
  }

  // Kawalan dikemas kini serta-merta (bukan dalam frame animasi),
  // supaya butang dan label sentiasa sepadan dengan keadaan semasa.
  function syncControls() {
    btn('reset').textContent = Math.round(target.s * 100) + '%'
    btn('in').disabled = target.s >= ZOOM_MAX - 0.001
    btn('out').disabled = target.s <= ZOOM_MIN + 0.001
    stage.classList.toggle('is-zoomed', target.s > ZOOM_MIN + 0.001)
  }

  function go(next) {
    const { w, h } = size()
    target = clampView(next, w, h)
    syncControls()
    if (!frame) frame = requestAnimationFrame(paint)
  }

  // Butang
  bar.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act
    if (!act) return
    const { w, h } = size()
    const cx = w / 2, cy = h / 2
    if (act === 'in') go(zoomAt(target, target.s * ZOOM_STEP, cx, cy, w, h))
    if (act === 'out') go(zoomAt(target, target.s / ZOOM_STEP, cx, cy, w, h))
    if (act === 'reset') go({ s: 1, x: 0, y: 0 })
  })

  // Tatal dengan Ctrl/⌘ (termasuk cubit pad sentuh). Tatal biasa tetap menggulung halaman.
  stage.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey)) return
    e.preventDefault()
    const { w, h } = size()
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
    const p = local(e)
    go(zoomAt(target, target.s * Math.exp(-dy * 0.0025), p.x, p.y, w, h))
  }, { passive: false })

  // Seret dan cubit
  const pointers = new Map()
  let drag = null
  let pinch = null
  const beginDrag = view => {
    const first = [...pointers.values()][0]
    drag = { x: first.x, y: first.y, view: { ...view } }
  }
  const beginPinch = () => {
    const [a, b] = [...pointers.values()]
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
    const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1
    const c = contentPoint(target, mid.x, mid.y)
    pinch = { dist, s0: target.s, mid, c }
  }

  stage.addEventListener('pointerdown', e => {
    if (e.button > 0) return
    stage.setPointerCapture?.(e.pointerId)
    const p = local(e)
    pointers.set(e.pointerId, p)
    if (pointers.size === 1) beginDrag(target)
    if (pointers.size === 2) { drag = null; beginPinch() }
  })

  stage.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return
    const p = local(e)
    pointers.set(e.pointerId, p)
    const { w, h } = size()
    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()]
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1
      const s = pinch.s0 * (dist / pinch.dist)
      go(clampView(anchorView(clamp(s, ZOOM_MIN, ZOOM_MAX), pinch.c.x, pinch.c.y, mid.x, mid.y), w, h))
    } else if (pointers.size === 1 && drag && target.s > ZOOM_MIN) {
      stage.classList.add('is-dragging')
      go({ s: target.s, x: drag.view.x + (p.x - drag.x), y: drag.view.y + (p.y - drag.y) })
    }
  })

  const endPointer = e => {
    if (!pointers.has(e.pointerId)) return
    pointers.delete(e.pointerId)
    pinch = null
    if (pointers.size === 1) beginDrag(target)
    if (pointers.size === 0) {
      drag = null
      stage.classList.remove('is-dragging')
    }
  }
  stage.addEventListener('pointerup', endPointer)
  stage.addEventListener('pointercancel', endPointer)

  // Dwi-klik: zum ke ${DOUBLE_TAP_ZOOM}× di titik itu, atau kembali ke 100%
  stage.addEventListener('dblclick', e => {
    const { w, h } = size()
    if (target.s > ZOOM_MIN + 0.001) return go({ s: 1, x: 0, y: 0 })
    const p = local(e)
    go(zoomAt(target, DOUBLE_TAP_ZOOM, p.x, p.y, w, h))
  })

  // Papan kekunci: + − 0, dan anak panah untuk alih bila di-zum
  stage.addEventListener('keydown', e => {
    const { w, h } = size()
    const step = 40
    const keys = {
      '+': () => go(zoomAt(target, target.s * ZOOM_STEP, w / 2, h / 2, w, h)),
      '=': () => go(zoomAt(target, target.s * ZOOM_STEP, w / 2, h / 2, w, h)),
      '-': () => go(zoomAt(target, target.s / ZOOM_STEP, w / 2, h / 2, w, h)),
      '0': () => go({ s: 1, x: 0, y: 0 }),
      ArrowLeft: () => go({ ...target, x: target.x + step }),
      ArrowRight: () => go({ ...target, x: target.x - step }),
      ArrowUp: () => go({ ...target, y: target.y + step }),
      ArrowDown: () => go({ ...target, y: target.y - step }),
    }
    if (keys[e.key]) { e.preventDefault(); keys[e.key]() }
  })

  // Muat semula kedudukan apabila saiz skrin berubah
  globalThis.addEventListener?.('resize', () => go(target))

  go({ s: 1, x: 0, y: 0 })
  return { get view() { return { ...target } }, reset: () => go({ s: 1, x: 0, y: 0 }) }
}
