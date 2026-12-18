import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const initialEntries = [
  { id: '1', title: 'Salary', amount: 60000 },
  { id: '2', title: 'Rent', amount: -18000 },
  { id: '3', title: 'Groceries', amount: -4200 },
]

const formatAmount = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount)

const ExpenseTracker = () => {
  const [entries, setEntries] = useState(initialEntries)
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = Number(amount)
    if (!title.trim() || value <= 0) return

    const signedAmount = type === 'expense' ? -value : value
    setEntries([...entries, { id: uuidv4(), title: title.trim(), amount: signedAmount }])
    setTitle('')
    setAmount('')
  }

  const sum = (items) => items.reduce((total, item) => total + item.amount, 0)
  const income = sum(entries.filter((entry) => entry.amount > 0))
  const expenses = -sum(entries.filter((entry) => entry.amount < 0))

  return (
    <div style={styles.container}>
      <h2 style={styles.balance}>Balance: {formatAmount(income - expenses)}</h2>
      <p>{`Income ${formatAmount(income)}, expenses ${formatAmount(expenses)}`}</p>
      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Description"
          aria-label="Description"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Amount"
          aria-label="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select aria-label="Type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button type="submit">Add</button>
      </form>
      {entries.map(({ id, title, amount }) => (
        <div key={id} style={styles.entry}>
          <span style={styles.title}>{title}</span>
          <span style={{ color: amount < 0 ? 'crimson' : 'green' }}>{formatAmount(amount)}</span>
          <button
            type="button"
            aria-label={`Delete ${title}`}
            onClick={() => setEntries(entries.filter((entry) => entry.id !== id))}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

const styles = {
  container: { maxWidth: 560 },
  balance: { marginTop: 0 },
  form: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  entry: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '8px 0',
    borderBottom: '1px solid #ddd',
  },
  title: { flex: 1, minWidth: 0, overflowWrap: 'anywhere' },
}

export default ExpenseTracker
