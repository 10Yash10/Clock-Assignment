import { useEffect, useMemo, useState } from 'react'
import { defaultAlarmForm } from '../constants/alarms'
import { loadAlarms, saveAlarms } from '../utils/alarmStorage'
import { playAlarmSound, stopAlarmSound } from '../utils/alarmSound'
import {
  formatClockTime,
  from24HourTime,
  shouldRing,
  to24HourTime,
} from '../utils/time'
import { navigateTo } from './useRoute'

export function useAlarmManager() {
  const [alarms, setAlarms] = useState(loadAlarms)
  const [form, setForm] = useState(defaultAlarmForm)
  const [editingId, setEditingId] = useState(null)
  const [now, setNow] = useState(new Date())
  const [playingAlarm, setPlayingAlarm] = useState(null)

  const activeAlarmCount = useMemo(
    () => alarms.filter((alarm) => alarm.active).length,
    [alarms],
  )

  useEffect(() => {
    saveAlarms(alarms)
  }, [alarms])

  useEffect(() => {
    if (playingAlarm?.tone) {
      playAlarmSound(playingAlarm.tone)
    } else {
      stopAlarmSound()
    }

    return () => stopAlarmSound()
  }, [playingAlarm])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = new Date()
      setNow(current)

      setAlarms((currentAlarms) =>
        currentAlarms.map((alarm) => {
          const triggerKey = shouldRing(alarm, current)
          if (!triggerKey) return alarm

          setPlayingAlarm({
            id: alarm.id,
            title: alarm.title,
            time: alarm.time,
            tone: alarm.tone ?? 'Radar',
          })
          navigateTo('/playing')

          return {
            ...alarm,
            lastTriggeredKey: triggerKey,
            snoozedUntil: '',
          }
        }),
      )
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  const resetForm = () => {
    setForm(defaultAlarmForm)
    setEditingId(null)
  }

  const buildAlarmPayload = () => ({
    title: form.title.trim() || 'Alarm',
    time: to24HourTime(form.hour, form.minute, form.period),
    snooze: form.snooze,
    snoozeMinutes: Number(form.snoozeMinutes) || 5,
    days: form.days,
    tone: form.tone,
    active: true,
  })

  const saveAlarm = () => {
    const payload = buildAlarmPayload()

    if (editingId) {
      setAlarms((current) =>
        current.map((alarm) =>
          alarm.id === editingId
            ? { ...alarm, ...payload, updatedAt: new Date().toISOString() }
            : alarm,
        ),
      )
    } else {
      setAlarms((current) => [
        {
          ...payload,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          lastTriggeredKey: '',
          snoozedUntil: '',
        },
        ...current,
      ])
    }

    resetForm()
    navigateTo('/alarms')
  }

  const openCreateForm = () => {
    resetForm()
    navigateTo('/set')
  }

  const openEditForm = (alarm) => {
    const parts = from24HourTime(alarm.time)
    setForm({
      title: alarm.title,
      hour: parts.hour,
      minute: parts.minute,
      period: parts.period,
      snooze: alarm.snooze ?? true,
      snoozeMinutes: alarm.snoozeMinutes ?? 5,
      days: alarm.days,
      tone: alarm.tone ?? 'Radar',
    })
    setEditingId(alarm.id)
    navigateTo('/set')
  }

  const toggleAlarm = (id) => {
    setAlarms((current) =>
      current.map((alarm) =>
        alarm.id === id ? { ...alarm, active: !alarm.active, snoozedUntil: '' } : alarm,
      ),
    )
  }

  const deleteAlarm = (id) => {
    setAlarms((current) => current.filter((alarm) => alarm.id !== id))
    if (editingId === id) resetForm()
  }

  const snoozeAlarm = (id) => {
    const alarm = alarms.find((item) => item.id === id)
    if (!alarm) return

    stopAlarmSound()
    setAlarms((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              active: true,
              snoozedUntil: new Date(
                Date.now() + Number(item.snoozeMinutes || 5) * 60000,
              ).toISOString(),
            }
          : item,
      ),
    )
    setPlayingAlarm(null)
    navigateTo('/')
  }

  const stopAlarm = () => {
    stopAlarmSound()
    setPlayingAlarm(null)
    navigateTo('/')
  }

  return {
    activeAlarmCount,
    alarms,
    clockTime: formatClockTime(now),
    dateLabel: now.toLocaleDateString([], {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    deleteAlarm,
    editingId,
    form,
    openCreateForm,
    openEditForm,
    playingAlarm,
    resetForm,
    saveAlarm,
    setForm,
    snoozeAlarm,
    stopAlarm,
    toggleAlarm,
  }
}
