import { toFullDays } from './time'

function migrateAlarm(alarm) {
  if (!alarm.time && alarm.hour) return alarm

  const migrated = { ...alarm }

  if (migrated.days?.[0]?.length === 3) {
    migrated.days = toFullDays(migrated.days)
  }

  if (!migrated.snooze && migrated.snooze !== false) {
    migrated.snooze = true
  }

  return migrated
}

export function loadAlarms() {
  try {
    const stored = localStorage.getItem('aurora-clock-alarms')
    const parsed = stored ? JSON.parse(stored) : []
    return parsed.map(migrateAlarm)
  } catch {
    return []
  }
}

export function saveAlarms(alarms) {
  localStorage.setItem('aurora-clock-alarms', JSON.stringify(alarms))
}
