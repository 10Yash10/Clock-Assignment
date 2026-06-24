import {
  DAY_BY_INDEX,
  FULL_TO_SHORT,
  SHORT_TO_FULL,
} from '../constants/alarms'

export function formatClockTime(date) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

export function formatDateLabel(date) {
  return date.toLocaleDateString([], {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateKey(date) {
  return date.toISOString().slice(0, 10)
}

export function to24HourTime(hour, minute, period) {
  let h = Number(hour)
  if (period === 'AM') {
    if (h === 12) h = 0
  } else if (h !== 12) {
    h += 12
  }
  return `${String(h).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

export function from24HourTime(time24) {
  const [hourStr, minute] = time24.split(':')
  let hour = Number(hourStr)
  const period = hour >= 12 ? 'PM' : 'AM'
  if (hour === 0) hour = 12
  else if (hour > 12) hour -= 12
  return {
    hour: String(hour).padStart(2, '0'),
    minute,
    period,
  }
}

export function format12HourDisplay(time24) {
  const { hour, minute, period } = from24HourTime(time24)
  return { time: `${hour}:${minute}`, period }
}

export function normalizeDays(days) {
  return days.map((day) => FULL_TO_SHORT[day] || day)
}

export function toFullDays(days) {
  return days.map((day) => SHORT_TO_FULL[day] || day)
}

export function getRepeatLabel(days) {
  const normalized = normalizeDays(days)
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const weekend = ['Sat', 'Sun']

  if (normalized.length === 7) return 'Everyday'
  if (
    normalized.length === 5 &&
    weekdays.every((day) => normalized.includes(day))
  ) {
    return 'Weekdays'
  }
  if (normalized.length === 1) return normalized[0]
  if (
    normalized.length === 2 &&
    weekend.every((day) => normalized.includes(day))
  ) {
    return 'Weekends'
  }
  return normalized.join(', ')
}

export function minutesFromTime(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function getDaysElapsed(createdAt, now) {
  const created = new Date(createdAt)
  const start = new Date(created.getFullYear(), created.getMonth(), created.getDate())
  const current = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.floor((current - start) / 86400000) + 1
}

export function shouldRing(alarm, now) {
  if (!alarm.active) return false

  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes(),
  ).padStart(2, '0')}`

  if (alarm.snoozedUntil) {
    const snoozedAt = new Date(alarm.snoozedUntil)
    const snoozeMinute = `${formatDateKey(snoozedAt)}-${snoozedAt.getHours()}:${snoozedAt.getMinutes()}`
    const isSnoozeDue = now >= snoozedAt && alarm.lastTriggeredKey !== snoozeMinute
    return isSnoozeDue ? snoozeMinute : false
  }

  const today = DAY_BY_INDEX[now.getDay()]
  const alarmDays = normalizeDays(alarm.days)
  const isSelectedDay = alarmDays.includes(today)

  if (!isSelectedDay) return false

  const isDue = alarm.time === currentTime
  const triggerKey = `${alarm.id}-${formatDateKey(now)}-${currentTime}`
  return isDue && alarm.lastTriggeredKey !== triggerKey ? triggerKey : false
}
