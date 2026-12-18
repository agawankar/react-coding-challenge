import { useState } from 'react'
import { splitBill } from './splitBill'

const tips = [0, 5, 10, 15]

const formatPaise = (paise) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100)

const BillSplitter = () => {
  const [bill, setBill] = useState('1000')
  const [tip, setTip] = useState(10)
  const [people, setPeople] = useState(3)

  const { total, shares } = splitBill(Number(bill), tip, people)

  return (
    <div style={styles.container}>
      <label style={styles.field}>
        Bill amount
        <input type="number" min="0" step="0.01" value={bill} onChange={(e) => setBill(e.target.value)} />
      </label>
      <div style={styles.tips}>
        {tips.map((percent) => (
          <button
            key={percent}
            type="button"
            aria-pressed={percent === tip}
            style={percent === tip ? styles.active : undefined}
            onClick={() => setTip(percent)}
          >
            {percent}% tip
          </button>
        ))}
      </div>
      <div style={styles.people}>
        <button type="button" aria-label="Fewer people" disabled={people === 1} onClick={() => setPeople(people - 1)}>
          −
        </button>
        {people} {people === 1 ? 'person' : 'people'}
        <button type="button" aria-label="More people" onClick={() => setPeople(people + 1)}>+</button>
      </div>
      <p>Total: {formatPaise(total)}</p>
      {shares.map(({ amount, count }) => (
        <p key={amount}>{`${count} ${count === 1 ? 'pays' : 'pay'} ${formatPaise(amount)}`}</p>
      ))}
    </div>
  )
}

const styles = {
  container: { maxWidth: 360 },
  field: { display: 'grid', gap: 4 },
  tips: { display: 'flex', flexWrap: 'wrap', gap: 8, margin: '14px 0' },
  active: { backgroundColor: '#dcefec', borderColor: 'teal' },
  people: { display: 'flex', alignItems: 'center', gap: 14 },
}

export default BillSplitter
