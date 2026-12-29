function partsFor(date, timeZone, options) {
  return new Intl.DateTimeFormat('en-GB', { timeZone, ...options }).formatToParts(date)
}

function part(parts, type) {
  return parts.find(item => item.type === type)?.value
}

export function todayStringInZone(timeZone = 'UTC') {
  const parts = partsFor(new Date(), timeZone, {
    year: 'numeric', month: '2-digit', day: '2-digit'
  })
  return `${part(parts, 'year')}-${part(parts, 'month')}-${part(parts, 'day')}`
}

export function formatTimeInZone(value, timeZone) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(date)
}

export function formatDateInZone(value, timeZone) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return null
  const parts = partsFor(date, timeZone, {
    year: 'numeric', month: '2-digit', day: '2-digit'
  })
  return `${part(parts, 'day')}/${part(parts, 'month')}/${part(parts, 'year')}`
}

export function timeStringInZone(value = new Date(), timeZone = 'UTC') {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) throw new Error('Tarikh/masa tidak sah.')
  const parts = partsFor(date, timeZone, {
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  })
  const hour = part(parts, 'hour') === '24' ? '00' : part(parts, 'hour')
  return `${hour}:${part(parts, 'minute')}`
}

function numericParts(parts) {
  const values = {}
  for (const type of ['year', 'month', 'day', 'hour', 'minute', 'second']) {
    values[type] = Number(part(parts, type))
  }
  if (values.hour === 24) values.hour = 0
  return values
}

function utcFromParts(values) {
  return Date.UTC(
    values.year, values.month - 1, values.day,
    values.hour, values.minute, values.second || 0
  )
}

function sameLocalTime(timestamp, timeZone, expected) {
  const actual = numericParts(partsFor(new Date(timestamp), timeZone, {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  }))
  return ['year', 'month', 'day', 'hour', 'minute', 'second']
    .every(key => actual[key] === expected[key])
}

/**
 * Convert a civil date/time in an IANA zone to a UTC Date.
 * If a DST fold makes the local time repeated, the earlier instant is used.
 * A local time in a DST gap is rejected rather than silently moved.
 */
export function zonedDateTimeToUtc(dateString, timeString, timeZone = 'UTC') {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateString || ''))
  const timeMatch = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(String(timeString || ''))
  if (!dateMatch || !timeMatch) throw new Error('Gunakan tarikh YYYY-MM-DD dan masa HH:MM.')
  const expected = {
    year: Number(dateMatch[1]),
    month: Number(dateMatch[2]),
    day: Number(dateMatch[3]),
    hour: Number(timeMatch[1]),
    minute: Number(timeMatch[2]),
    second: Number(timeMatch[3] || 0)
  }
  const calendarCheck = new Date(Date.UTC(expected.year, expected.month - 1, expected.day))
  if (
    expected.month < 1 || expected.month > 12 || expected.day < 1 || expected.day > 31
    || expected.hour > 23 || expected.minute > 59 || expected.second > 59
    || calendarCheck.getUTCFullYear() !== expected.year
    || calendarCheck.getUTCMonth() + 1 !== expected.month
    || calendarCheck.getUTCDate() !== expected.day
  ) {
    throw new Error('Tarikh atau masa tempatan tidak sah.')
  }

  // Sample nearby offsets so both sides of a DST transition are considered.
  const localAsUtc = utcFromParts(expected)
  const day = 24 * 60 * 60 * 1000
  const offsets = new Set()
  for (const delta of [-2 * day, -day, 0, day, 2 * day]) {
    const timestamp = localAsUtc + delta
    const actual = numericParts(partsFor(new Date(timestamp), timeZone, {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    }))
    offsets.add(utcFromParts(actual) - timestamp)
  }
  const candidates = [...offsets]
    .map(offset => localAsUtc - offset)
    .filter(timestamp => sameLocalTime(timestamp, timeZone, expected))
    .sort((a, b) => a - b)
  if (!candidates.length) {
    throw new Error('Masa tempatan tidak wujud pada timezone ini (mungkin jurang DST). Semak tarikh/masa.')
  }
  return new Date(candidates[0])
}

export function addDaysToDateString(dateString, days = 1) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateString || ''))
  if (!match) throw new Error('Gunakan tarikh YYYY-MM-DD.')
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + days))
  return date.toISOString().slice(0, 10)
}
