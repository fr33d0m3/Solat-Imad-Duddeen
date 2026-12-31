// Pengiraan kiblat luar talian. Sudut dikira sebagai bearing great-circle dari lokasi ke Kaabah,
// diukur dari utara benar (bukan utara magnet).

export const KAABA = Object.freeze({ lat: 21.422487, lon: 39.826206 })

// Di bawah ambang ini lokasi dianggap berada di Kaabah dan sudut tidak bermakna.
const AT_KAABA_KM = 1

const DIRECTIONS = ['U', 'TL', 'T', 'TG', 'S', 'BD', 'B', 'BL']

const rad = deg => (deg * Math.PI) / 180
const deg = rad => (rad * 180) / Math.PI

export function distanceToKaabaKm(lat, lon) {
  const p1 = rad(lat)
  const p2 = rad(KAABA.lat)
  const dPhi = p2 - p1
  const dLambda = rad(KAABA.lon - lon)
  const a = Math.sin(dPhi / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dLambda / 2) ** 2
  return 2 * 6371.0088 * Math.asin(Math.sqrt(a))
}

// Mengembalikan sudut 0–360 dari utara benar, atau null jika lokasi berada di Kaabah.
export function qiblaBearing(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null
  if (distanceToKaabaKm(lat, lon) < AT_KAABA_KM) return null
  const phi = rad(lat)
  const lambdaK = rad(KAABA.lon)
  const phiK = rad(KAABA.lat)
  const y = Math.sin(lambdaK - rad(lon))
  const x = Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - rad(lon))
  return (deg(Math.atan2(y, x)) + 360) % 360
}

// Label 8 arah dalam Bahasa Melayu: U, TL, T, TG, S, BD, B, BL.
export function cardinalLabel(bearing) {
  const index = Math.floor((((bearing % 360) + 360 + 22.5) % 360) / 45)
  return DIRECTIONS[index]
}

// Sudut putaran anak panah: kiblat relatif kepada hala telefon.
export function arrowRotation(qiblaDeg, headingDeg) {
  return (((qiblaDeg - headingDeg) % 360) + 360) % 360
}

// Ambil hala telefon daripada peristiwa orientasi.
// iOS: webkitCompassHeading (sudah dari utara magnet). Peranti lain: alpha dengan absolute=true.
// Mengembalikan null jika sensor tidak memberi hala yang boleh dipercayai.
export function headingFromOrientation(event) {
  if (!event) return null
  if (typeof event.webkitCompassHeading === 'number' && event.webkitCompassHeading >= 0) {
    return event.webkitCompassHeading
  }
  if (event.absolute === true && typeof event.alpha === 'number') {
    return (360 - event.alpha + 360) % 360
  }
  return null
}

// Putaran cincin utara pada dail: cincin 'U' menghala ke utara benar apabila hala telefon
// dan pembetulan manual (offset) sudah betul. Nilai dalam 0–360.
export function dialRotation(headingDeg, offsetDeg = 0) {
  return (((offsetDeg - headingDeg) % 360) + 360) % 360
}

// Sudut skrin ikon Kaabah selepas dail diputar. Dekat 0 bermakna ikon berada di atas (menghadap kiblat).
export function kaabaScreenAngle(qiblaDeg, rotationDeg) {
  return (((qiblaDeg + rotationDeg) % 360) + 360) % 360
}
