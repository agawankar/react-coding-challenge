import { useState } from 'react'
import { DEMO_ACCOUNT, logIn } from './api'

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      onLogin(await logIn(username.trim(), password))
    } catch (err) {
      setError(err.message)
      setIsLoading(false)
    }
  }

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <p>{`This is a demo. Use ${DEMO_ACCOUNT.username} and ${DEMO_ACCOUNT.password}. Nothing is sent anywhere.`}</p>
      <label style={styles.field}>
        Username
        <input type="text" required autoComplete="off" value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label style={styles.field}>
        Password
        <input type="password" required autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isLoading}>{isLoading ? 'Logging in…' : 'Log in'}</button>
    </form>
  )
}

const styles = {
  form: { maxWidth: 320 },
  field: { display: 'grid', gap: 4, marginBottom: 12 },
}

export default LoginForm
