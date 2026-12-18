import { useState } from 'react'

const rules = [
  { label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { label: 'A lowercase letter', test: (value) => /[a-z]/.test(value) },
  { label: 'An uppercase letter', test: (value) => /[A-Z]/.test(value) },
  { label: 'A number', test: (value) => /\d/.test(value) },
  { label: 'A special character', test: (value) => /[^A-Za-z0-9\s]/.test(value) },
]

const getStrength = (score) => {
  if (score <= 2) return { label: 'Weak', color: 'crimson' }
  if (score <= 4) return { label: 'Medium', color: 'darkorange' }
  return { label: 'Strong', color: 'seagreen' }
}

const PasswordStrength = () => {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)

  const score = rules.filter(({ test }) => test(password)).length
  const { label, color } = getStrength(score)

  return (
    <div style={styles.container}>
      <input
        type={visible ? 'text' : 'password'}
        placeholder="Choose a password"
        aria-label="Password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />{' '}
      <button type="button" onClick={() => setVisible(!visible)}>{visible ? 'Hide' : 'Show'}</button>
      <div style={styles.track}>
        <div
          style={{ height: '100%', width: `${(score / rules.length) * 100}%`, backgroundColor: color }}
        />
      </div>
      {password && <p>Strength: {label}</p>}
      {rules.map(({ label, test }) => (
        <div key={label}>{`${test(password) ? '✅' : '⬜'} ${label}`}</div>
      ))}
    </div>
  )
}

const styles = {
  container: { maxWidth: 340 },
  track: { height: 8, margin: '14px 0', backgroundColor: '#ddd' },
}

export default PasswordStrength
