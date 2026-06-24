import { motion } from 'motion/react'
import {
  format12HourDisplay,
  getRepeatLabel,
} from '../../utils/time'

function AlarmListItem({
  alarm,
  editMode = false,
  onEdit,
  onRemove,
  onToggle,
}) {
  const { time, period } = format12HourDisplay(alarm.time)
  const repeat = getRepeatLabel(alarm.days)

  return (
    <motion.li
      className={`list-item ${alarm.active ? '' : 'off'} ${editMode ? 'edit' : ''}`}
      layout
      whileHover={editMode ? undefined : { x: 4 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      {editMode && (
        <button
          className="remove-btn"
          type="button"
          aria-label={`Delete ${alarm.title}`}
          onClick={() => onRemove(alarm.id)}
        >
          <span className="remove-icon" aria-hidden="true" />
        </button>
      )}
      <label
        className="item-content"
        onClick={editMode ? () => onEdit(alarm) : undefined}
        onKeyDown={
          editMode
            ? (event) => {
                if (event.key === 'Enter') onEdit(alarm)
              }
            : undefined
        }
        role={editMode ? 'button' : undefined}
        tabIndex={editMode ? 0 : undefined}
      >
        {!editMode && (
          <input
            checked={alarm.active}
            type="checkbox"
            onChange={() => onToggle(alarm.id)}
            aria-label={`Toggle ${alarm.title}`}
          />
        )}
        <strong>
          {time} <sub>{period}</sub>
        </strong>
        <small>
          {alarm.title}, {repeat}
        </small>
      </label>
    </motion.li>
  )
}

export default AlarmListItem
