import AlarmListItem from '../components/alarms/AlarmListItem'
import ScreenNav from '../components/layout/ScreenNav'

function EditAlarmsPage({ alarms, onDelete, onEdit, onToggle }) {
  const sorted = [...alarms].sort((a, b) => a.time.localeCompare(b.time))

  return (
    <section className="wrap screen-edit">
      <ScreenNav
        left={
          <a className="nav-pill" href="#/alarms">
            Done
          </a>
        }
        title="Edit Alarm"
      />

      <div className="page">
        {sorted.length === 0 ? (
          <div className="clock empty-state">
            <p>No Alarms set</p>
          </div>
        ) : (
          <ul className="list">
            {sorted.map((alarm) => (
              <AlarmListItem
                alarm={alarm}
                editMode
                key={alarm.id}
                onEdit={onEdit}
                onRemove={onDelete}
                onToggle={onToggle}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default EditAlarmsPage
