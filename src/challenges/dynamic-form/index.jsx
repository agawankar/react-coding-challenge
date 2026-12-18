import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const createGuest = () => ({ id: uuidv4(), name: '', meal: 'Vegetarian' })

const DynamicForm = () => {
  const [guests, setGuests] = useState(() => [createGuest()])
  const [saved, setSaved] = useState(null)

  const updateGuest = (id, changes) => {
    setSaved(null)
    setGuests(guests.map((guest) => (guest.id === id ? { ...guest, ...changes } : guest)))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(guests)
  }

  return (
    <form onSubmit={handleSubmit}>
      {guests.map(({ id, name, meal }, index) => (
        <div key={id} style={styles.row}>
          <input
            type="text"
            required
            placeholder={`Guest ${index + 1}`}
            aria-label={`Name of guest ${index + 1}`}
            value={name}
            onChange={(e) => updateGuest(id, { name: e.target.value })}
          />
          <select
            aria-label={`Meal for guest ${index + 1}`}
            value={meal}
            onChange={(e) => updateGuest(id, { meal: e.target.value })}
          >
            <option>Vegetarian</option>
            <option>Vegan</option>
            <option>Chicken</option>
          </select>
          <button
            type="button"
            disabled={guests.length === 1}
            onClick={() => setGuests(guests.filter((guest) => guest.id !== id))}
          >
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => setGuests([...guests, createGuest()])}>Add guest</button>{' '}
      <button type="submit">Save</button>
      {saved && (
        <p role="status">Saved: {saved.map(({ name, meal }) => `${name} (${meal})`).join(', ')}</p>
      )}
    </form>
  )
}

const styles = {
  row: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
}

export default DynamicForm
