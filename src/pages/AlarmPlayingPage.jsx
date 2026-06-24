import { format12HourDisplay } from '../utils/time'

function AlarmPlayingPage({ alarm, clockTime, dateLabel, onSnooze, onStop }) {
  if (!alarm) return null

  const { period } = format12HourDisplay(alarm.time)

  return (
    <section className="wrap screen-playing">
      <div className="page alarm-playing">
        <div className="clock">
          <span>
            {clockTime.split(':').slice(0, 2).join(':')}
            <sub>{period}</sub>
          </span>
          <small>{dateLabel}</small>
          <p className="alarm-label">{alarm.title}</p>
          {alarm.tone && alarm.tone !== 'None' && (
            <p className="alarm-sound">{alarm.tone} sound</p>
          )}
        </div>

        <div className="action">
          <button className="button" type="button" onClick={() => onSnooze(alarm.id)}>
            Snooze
          </button>
          <button className="button small" type="button" onClick={onStop}>
            Stop
          </button>
        </div>
      </div>
    </section>
  )
}

export default AlarmPlayingPage
