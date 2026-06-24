export const DAY_OPTIONS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const FULL_DAY_OPTIONS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export const DAY_BY_INDEX = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const FULL_TO_SHORT = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
}

export const SHORT_TO_FULL = Object.fromEntries(
  Object.entries(FULL_TO_SHORT).map(([full, short]) => [short, full]),
)

export const SOUND_OPTIONS = ['None', 'Radar', 'Beep']

export const STORAGE_KEY = 'aurora-clock-alarms'

export const defaultAlarmForm = {
  title: '',
  hour: '07',
  minute: '30',
  period: 'AM',
  snooze: true,
  snoozeMinutes: 5,
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  tone: 'Radar',
}
