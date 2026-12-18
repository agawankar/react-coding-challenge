import { useState } from 'react'

const initialEmails = [
  { id: 1, from: 'City Library', subject: 'Your book is ready to collect' },
  { id: 2, from: 'Rhea', subject: 'Photos from Saturday' },
  { id: 3, from: 'Metro Power', subject: 'Your December bill' },
  { id: 4, from: 'Book Club', subject: 'Next month we are reading' },
  { id: 5, from: 'Arjun', subject: 'Lunch on Friday?' },
]

const BulkSelect = () => {
  const [emails, setEmails] = useState(initialEmails)
  const [selected, setSelected] = useState([])
  const [lastId, setLastId] = useState(null)

  const allSelected = emails.length > 0 && selected.length === emails.length

  const handleToggle = (id, withShift) => {
    const isChecked = !selected.includes(id)
    const index = emails.findIndex((email) => email.id === id)
    const lastIndex = emails.findIndex((email) => email.id === lastId)

    // With Shift, everything from the last click to this one follows along
    const from = withShift && lastIndex !== -1 ? lastIndex : index
    const ids = emails.slice(Math.min(from, index), Math.max(from, index) + 1).map((email) => email.id)

    const others = selected.filter((item) => !ids.includes(item))
    setSelected(isChecked ? [...others, ...ids] : others)
    setLastId(id)
  }

  const handleDelete = () => {
    setEmails(emails.filter(({ id }) => !selected.includes(id)))
    setSelected([])
    setLastId(null)
  }

  return (
    <>
      <div style={styles.row}>
        <label>
          <input
            type="checkbox"
            disabled={emails.length === 0}
            checked={allSelected}
            ref={(el) => {
              if (el) el.indeterminate = selected.length > 0 && !allSelected
            }}
            onChange={() => setSelected(allSelected ? [] : emails.map(({ id }) => id))}
          />{' '}
          Select all
        </label>
        <button type="button" disabled={selected.length === 0} onClick={handleDelete}>
          Delete {selected.length}
        </button>
      </div>
      {emails.map(({ id, from, subject }) => (
        <label key={id} style={styles.row}>
          <input
            type="checkbox"
            checked={selected.includes(id)}
            onChange={(e) => handleToggle(id, e.nativeEvent.shiftKey)}
          />
          <strong>{from}</strong> {subject}
        </label>
      ))}
      {emails.length === 0 && <p>Your inbox is empty</p>}
    </>
  )
}

const styles = {
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
    padding: '8px 0',
    borderBottom: '1px solid #ddd',
    userSelect: 'none',
  },
}

export default BulkSelect
