import { useState } from 'react'
import { WORD_LENGTH, pickWord, scoreGuess } from './words'

const MAX_GUESSES = 6

const colors = { correct: 'seagreen', present: 'goldenrod', absent: 'dimgrey' }

const WordGuess = () => {
  const [answer, setAnswer] = useState(pickWord)
  const [guesses, setGuesses] = useState([])
  const [input, setInput] = useState('')

  const isWon = guesses.includes(answer)
  const isOver = isWon || guesses.length === MAX_GUESSES

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.length !== WORD_LENGTH) return
    setGuesses([...guesses, input])
    setInput('')
  }

  const handleRestart = () => {
    setAnswer(pickWord())
    setGuesses([])
    setInput('')
  }

  return (
    <div style={styles.container}>
      <p>Green is the right place. Yellow is the right letter in the wrong place.</p>
      <div style={styles.grid}>
        {Array.from({ length: MAX_GUESSES }, (_, row) => {
          const guess = guesses[row]
          const result = guess && scoreGuess(guess, answer)
          return Array.from({ length: WORD_LENGTH }, (_, column) => (
            <div
              key={`${row}-${column}`}
              aria-label={guess && `${guess[column]}, ${result[column]}`}
              style={guess ? { ...styles.cell, backgroundColor: colors[result[column]] } : styles.cell}
            >
              {guess?.[column]}
            </div>
          ))
        })}
      </div>
      {isOver ? (
        <>
          <p role="status">{isWon ? 'You got it' : `The word was ${answer}`}</p>
          <button type="button" onClick={handleRestart}>Play again</button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            aria-label="Your guess"
            placeholder="Five letters"
            autoComplete="off"
            maxLength={WORD_LENGTH}
            value={input}
            onChange={(e) => setInput(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
          />{' '}
          <button type="submit" disabled={input.length !== WORD_LENGTH}>Guess</button>
        </form>
      )}
    </div>
  )
}

const styles = {
  container: { maxWidth: 320, margin: '0 auto', textAlign: 'center' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(5, 48px)', gap: 5, justifyContent: 'center', marginBottom: 16 },
  cell: {
    display: 'grid',
    placeItems: 'center',
    height: 48,
    border: '1px solid #aaa',
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
}

export default WordGuess
