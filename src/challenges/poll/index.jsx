import { useState } from 'react'

const initialVotes = { 'Local state': 42, Context: 27, Redux: 31, Zustand: 38 }

const Poll = () => {
  const [votes, setVotes] = useState(initialVotes)
  const [choice, setChoice] = useState(null)

  const total = Object.values(votes).reduce((sum, count) => sum + count, 0)

  const handleVote = (option) => {
    setVotes({ ...votes, [option]: votes[option] + 1 })
    setChoice(option)
  }

  const handleUndo = () => {
    setVotes({ ...votes, [choice]: votes[choice] - 1 })
    setChoice(null)
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.question}>What do you reach for first to manage state?</h2>
      {Object.entries(votes).map(([option, count]) => {
        if (!choice) {
          return (
            <button key={option} type="button" style={styles.option} onClick={() => handleVote(option)}>
              {option}
            </button>
          )
        }

        const percent = Math.round((count / total) * 100)
        return (
          <div key={option} style={styles.result}>
            <div style={{ ...styles.bar, width: `${percent}%` }} />
            <span style={styles.label}>
              {`${option}${option === choice ? ' (your vote)' : ''}: ${percent}%`}
            </span>
          </div>
        )
      })}
      {choice && (
        <>
          <p>{total} votes</p>
          <button type="button" onClick={handleUndo}>Change vote</button>
        </>
      )}
    </div>
  )
}

const styles = {
  container: { maxWidth: 440 },
  question: { marginTop: 0, fontSize: 18 },
  option: { display: 'block', width: '100%', height: 40, marginBottom: 8, textAlign: 'left' },
  result: { position: 'relative', height: 40, marginBottom: 8, backgroundColor: '#eee' },
  bar: { height: '100%', backgroundColor: 'lightblue' },
  label: { position: 'absolute', top: 8, left: 12 },
}

export default Poll
