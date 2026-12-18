import { useState } from 'react'
import { getMonthCells } from './getMonthCells'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const Calendar = () => {
  const [today] = useState(() => new Date())
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selected, setSelected] = useState(today)

  const changeMonth = (step) => {
    setMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + step, 1))
  }

  const isSelected = (date) => date.toDateString() === selected.toDateString()

  return (
    <div style={styles.calendar}>
      <div style={styles.header}>
        <button type="button" onClick={() => changeMonth(-1)}>Prev</button>
        <strong>{month.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</strong>
        <button type="button" onClick={() => changeMonth(1)}>Next</button>
      </div>
      <div style={styles.grid}>
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
        {getMonthCells(month).map((date, index) =>
          date ? (
            <button
              key={index}
              type="button"
              aria-pressed={isSelected(date)}
              style={isSelected(date) ? { ...styles.day, ...styles.selected } : styles.day}
              onClick={() => setSelected(date)}
            >
              {date.getDate()}
            </button>
          ) : (
            <span key={index} />
          )
        )}
      </div>
      <p>Selected: {selected.toLocaleDateString('en', { dateStyle: 'long' })}</p>
    </div>
  )
}

const styles = {
  calendar: { maxWidth: 360, margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' },
  day: { padding: '8px 0' },
  selected: { backgroundColor: 'teal', color: 'white' },
}

export default Calendar
