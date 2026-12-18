import { useState } from 'react'

const initialItems = ['Email', 'Calendar', 'Chat', 'Files', 'Notes', 'Tasks'].map((name, index) => ({
  name,
  side: index < 4 ? 'available' : 'installed',
}))

const lists = [
  { side: 'available', label: 'Available', other: 'installed', action: 'Install selected' },
  { side: 'installed', label: 'Installed', other: 'available', action: 'Remove selected' },
]

const TransferList = () => {
  const [items, setItems] = useState(initialItems)
  const [checked, setChecked] = useState([])

  const handleToggle = (name) => {
    setChecked((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    )
  }

  const isMoving = (item, side) => item.side === side && checked.includes(item.name)

  const handleMove = (from, to) => {
    const moving = items.filter((item) => isMoving(item, from)).map(({ name }) => name)
    setItems(items.map((item) => (moving.includes(item.name) ? { ...item, side: to } : item)))
    setChecked(checked.filter((name) => !moving.includes(name)))
  }

  return (
    <div style={styles.lists}>
      {lists.map(({ side, label, other, action }) => (
        <section key={side} aria-label={label} style={styles.list}>
          <strong>{label}</strong>
          <div style={styles.items}>
            {items
              .filter((item) => item.side === side)
              .map(({ name }) => (
                <label key={name} style={styles.item}>
                  <input
                    type="checkbox"
                    checked={checked.includes(name)}
                    onChange={() => handleToggle(name)}
                  />{' '}
                  {name}
                </label>
              ))}
          </div>
          <button
            type="button"
            disabled={!items.some((item) => isMoving(item, side))}
            onClick={() => handleMove(side, other)}
          >
            {action}
          </button>
        </section>
      ))}
    </div>
  )
}

const styles = {
  lists: { display: 'flex', flexWrap: 'wrap', gap: 16 },
  list: { width: 220, padding: 14, border: '1px solid #ccc', borderRadius: 6 },
  items: { minHeight: 190, padding: '10px 0' },
  item: { display: 'block', padding: '3px 0' },
}

export default TransferList
