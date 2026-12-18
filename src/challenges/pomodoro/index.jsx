import { useEffect, useState } from 'react'

const sessions = {
  focus: { label: 'Focus', seconds: 25 * 60, next: 'rest' },
  rest: { label: 'Break', seconds: 5 * 60, next: 'focus' },
}

const startSession = (name) => ({ name, secondsLeft: sessions[name].seconds })

const tick = ({ name, secondsLeft }) =>
  secondsLeft > 1 ? { name, secondsLeft: secondsLeft - 1 } : startSession(sessions[name].next)

const formatTime = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

const Pomodoro = () => {
  const [session, setSession] = useState(() => startSession('focus'))
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => setSession(tick), 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  const { label, seconds, next } = sessions[session.name]

  return (
    <div style={styles.container}>
      <p>{label}</p>
      <p style={styles.time}>{formatTime(session.secondsLeft)}</p>
      <progress max={seconds} value={seconds - session.secondsLeft} aria-label="Session progress" />
      <div style={styles.controls}>
        <button type="button" onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={() => setSession(startSession(session.name))}>Reset</button>
        <button type="button" onClick={() => setSession(startSession(next))}>
          Skip to {sessions[next].label.toLowerCase()}
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: { textAlign: 'center' },
  time: { margin: 0, fontSize: 56, fontVariantNumeric: 'tabular-nums' },
  controls: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 20 },
}

export default Pomodoro
