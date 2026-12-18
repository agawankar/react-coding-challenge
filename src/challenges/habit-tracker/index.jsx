import { useState } from 'react'
import { getLongestStreak } from './getLongestStreak'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const initialHabits = [
  { name: 'Read', done: [true, true, false, true, true, true, false] },
  { name: 'Walk', done: [true, false, false, true, false, false, false] },
]

const HabitTracker = () => {
  const [habits, setHabits] = useState(initialHabits)
  const [name, setName] = useState('')

  const isDuplicate = habits.some((habit) => habit.name.toLowerCase() === name.trim().toLowerCase())

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim() || isDuplicate) return
    setHabits([...habits, { name: name.trim(), done: days.map(() => false) }])
    setName('')
  }

  const handleToggle = (habitName, dayIndex) => {
    setHabits(
      habits.map((habit) =>
        habit.name === habitName
          ? { ...habit, done: habit.done.map((value, i) => (i === dayIndex ? !value : value)) }
          : habit
      )
    )
  }

  return (
    <>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.cell}>Habit</th>
            {days.map((day) => (
              <th key={day} style={styles.cell}>{day}</th>
            ))}
            <th style={styles.cell}>Best streak</th>
          </tr>
        </thead>
        <tbody>
          {habits.map((habit) => (
            <tr key={habit.name}>
              <td style={styles.cell}>{habit.name}</td>
              {days.map((day, index) => (
                <td key={day} style={styles.cell}>
                  <input
                    type="checkbox"
                    aria-label={`${habit.name} on ${day}`}
                    checked={habit.done[index]}
                    onChange={() => handleToggle(habit.name, index)}
                  />
                </td>
              ))}
              <td style={styles.cell}>{getLongestStreak(habit.done)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="New habit"
          aria-label="New habit"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />{' '}
        <button type="submit">Add</button>
      </form>
      {isDuplicate && <p>You already track this habit</p>}
    </>
  )
}

const styles = {
  table: { marginBottom: 16, borderCollapse: 'collapse' },
  cell: { padding: '8px 10px', borderBottom: '1px solid #ddd', textAlign: 'center' },
}

export default HabitTracker
