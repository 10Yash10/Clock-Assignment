import AlarmListItem from "../components/alarms/AlarmListItem";
import ScreenNav from "../components/layout/ScreenNav";
import Toolbar from "../components/layout/Toolbar";

function AlarmListPage({ alarms, onAdd, onEdit, onToggle, activeAlarmCount }) {
  const sorted = [...alarms].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <section className="wrap screen-alarms">
      <ScreenNav
        left={
          <a className="nav-pill" href="#/alarms/edit">
            Edit
          </a>
        }
        title="Alarm"
        right={
          <button className="nav-pill" type="button" onClick={onAdd}>
            Add
          </button>
        }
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
                key={alarm.id}
                onEdit={onEdit}
                onToggle={onToggle}
              />
            ))}
          </ul>
        )}
      </div>

      <Toolbar
        links={[
          { href: "#/", label: "Clock" },
          {
            href: "#/alarms",
            label: "Alarm",
            badge: activeAlarmCount,
            active: true,
          },
        ]}
      />
    </section>
  );
}

export default AlarmListPage;
