import { useEffect } from "react";
import PhoneShell from "./components/layout/PhoneShell";
import { useAlarmManager } from "./hooks/useAlarmManager";
import { useRoute } from "./hooks/useRoute";
import AlarmFormPage from "./pages/AlarmFormPage";
import AlarmListPage from "./pages/AlarmListPage";
import AlarmPlayingPage from "./pages/AlarmPlayingPage";
import EditAlarmsPage from "./pages/EditAlarmsPage";
import HomePage from "./pages/HomePage";
import { unlockAudio } from "./utils/alarmSound";
import "./App.css";

function App() {
  const { route } = useRoute();
  const alarm = useAlarmManager();

  useEffect(() => {
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  return (
    <PhoneShell>
      {route === "/" && (
        <HomePage
          activeAlarmCount={alarm.activeAlarmCount}
          clockTime={alarm.clockTime}
          dateLabel={alarm.dateLabel}
        />
      )}

      {route === "/alarms" && (
        <AlarmListPage
          alarms={alarm.alarms}
          onAdd={alarm.openCreateForm}
          onEdit={alarm.openEditForm}
          onToggle={alarm.toggleAlarm}
          activeAlarmCount={alarm.activeAlarmCount}
        />
      )}

      {route === "/alarms/edit" && (
        <EditAlarmsPage
          alarms={alarm.alarms}
          onDelete={alarm.deleteAlarm}
          onEdit={alarm.openEditForm}
          onToggle={alarm.toggleAlarm}
        />
      )}

      {route === "/set" && (
        <AlarmFormPage
          editingId={alarm.editingId}
          form={alarm.form}
          onCancel={() => {
            alarm.resetForm();
            window.location.hash = "#/alarms";
          }}
          onChange={alarm.setForm}
          onDelete={(id) => {
            alarm.deleteAlarm(id);
            window.location.hash = "#/alarms";
          }}
          onSave={alarm.saveAlarm}
        />
      )}

      {route === "/playing" && alarm.playingAlarm && (
        <AlarmPlayingPage
          alarm={alarm.playingAlarm}
          clockTime={alarm.clockTime}
          dateLabel={alarm.dateLabel}
          onSnooze={alarm.snoozeAlarm}
          onStop={alarm.stopAlarm}
        />
      )}
    </PhoneShell>
  );
}

export default App;
