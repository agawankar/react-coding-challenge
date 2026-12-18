import { useState } from 'react'

const TEXT = 'Good code is easy to read, easy to change and easy to delete when it is no longer needed.'

const TypingTest = () => {
  const [typed, setTyped] = useState('')
  const [startedAt, setStartedAt] = useState(null)
  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    const value = e.target.value.slice(0, TEXT.length)
    const now = Date.now()
    const start = startedAt ?? now
    setStartedAt(start)
    setTyped(value)

    if (value.length === TEXT.length) {
      const minutes = Math.max(now - start, 1) / 60000
      const correct = [...value].filter((letter, i) => letter === TEXT[i]).length
      setResult({
        // By convention a word is five characters
        speed: Math.round(correct / 5 / minutes),
        accuracy: Math.round((correct / TEXT.length) * 100),
      })
    }
  }

  const handleRestart = () => {
    setTyped('')
    setStartedAt(null)
    setResult(null)
  }

  const getColor = (index) => {
    if (index >= typed.length) return 'grey'
    return typed[index] === TEXT[index] ? 'green' : 'red'
  }

  return (
    <>
      <p style={styles.text}>
        {[...TEXT].map((letter, index) => (
          <span key={index} style={{ color: getColor(index) }}>{letter}</span>
        ))}
      </p>
      <textarea
        rows={3}
        aria-label="Type the text above"
        placeholder="Start typing. The clock starts with your first key."
        style={styles.input}
        disabled={result !== null}
        value={typed}
        onChange={handleChange}
      />
      {result && (
        <p role="status">{`${result.speed} words per minute, ${result.accuracy}% accurate`}</p>
      )}
      <button type="button" disabled={!typed} onClick={handleRestart}>Restart</button>
    </>
  )
}

const styles = {
  text: { marginTop: 0, fontSize: 20 },
  input: { display: 'block', width: '100%', marginBottom: 12, padding: 8, font: 'inherit' },
}

export default TypingTest
