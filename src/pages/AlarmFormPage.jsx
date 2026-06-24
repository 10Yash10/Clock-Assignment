import { FULL_DAY_OPTIONS, SOUND_OPTIONS } from '../constants/alarms'
import ScreenNav from '../components/layout/ScreenNav'
import { previewAlarmSound } from '../utils/alarmSound'

function AlarmFormPage({ editingId, form, onCancel, onChange, onDelete, onSave }) {
  const toggleDay = (day) => {
    const next = form.days.includes(day)
      ? form.days.filter((d) => d !== day)
      : [...form.days, day]
    onChange({ ...form, days: next })
  }

  const hours = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, '0'),
  )
  const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'))

  return (
    <section className="wrap screen-form">
      <ScreenNav
        left={
          <button className="nav-pill" type="button" onClick={onCancel}>
            Cancel
          </button>
        }
        title={editingId ? 'Edit Alarm' : 'Add Alarm'}
        right={
          <button className="nav-pill" type="button" onClick={onSave}>
            Save
          </button>
        }
      />

      <div className="page form-page">
        <p className="block-title">Select Time</p>
        <div className="block-inner">
          <div className="time-row">
            <select
              value={form.hour}
              onChange={(e) => onChange({ ...form, hour: e.target.value })}
            >
              {hours.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
            <select
              value={form.minute}
              onChange={(e) => onChange({ ...form, minute: e.target.value })}
            >
              {minutes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={form.period}
              onChange={(e) => onChange({ ...form, period: e.target.value })}
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>

          <label className="select-row">
            <input
              checked={form.snooze}
              type="checkbox"
              onChange={(e) => onChange({ ...form, snooze: e.target.checked })}
            />
            <span>Snooze</span>
          </label>

          <label className="select-row">
            <input
              placeholder="Label"
              type="text"
              value={form.title}
              onChange={(e) => onChange({ ...form, title: e.target.value })}
            />
            <span>Label</span>
          </label>
        </div>

        <p className="block-title">Repeat</p>
        <ul className="list">
          {FULL_DAY_OPTIONS.map((day) => (
            <li className={`list-item select ${form.days.includes(day) ? 'selected' : ''}`} key={day}>
              <label>
                <input
                  checked={form.days.includes(day)}
                  type="checkbox"
                  onChange={() => toggleDay(day)}
                />
                <span>{day}</span>
              </label>
            </li>
          ))}
        </ul>

        <p className="block-title">Sound</p>
        <ul className="list">
          {SOUND_OPTIONS.map((sound) => (
            <li
              className={`list-item select ${form.tone === sound ? 'selected' : ''}`}
              key={sound}
            >
              <label>
                <input
                  checked={form.tone === sound}
                  name="sound"
                  type="radio"
                  onChange={() => {
                    onChange({ ...form, tone: sound })
                    previewAlarmSound(sound)
                  }}
                />
                <span>{sound}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="action">
        <button className="button" type="button" onClick={onSave}>
          Save Alarm
        </button>
        {editingId && (
          <button
            className="button danger"
            type="button"
            onClick={() => onDelete(editingId)}
          >
            Delete Alarm
          </button>
        )}
      </div>
    </section>
  )
}

export default AlarmFormPage
