import { useState } from 'react'

const MAX_MISTAKES = 6
const words = ['JAVASCRIPT', 'COMPONENT', 'UMBRELLA', 'MOUNTAIN', 'BICYCLE', 'LIBRARY', 'SANDWICH']
const alphabet = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']

const pickWord = () => words[Math.floor(Math.random() * words.length)]

const Hangman = () => {
  const [word, setWord] = useState(pickWord)
  const [guessed, setGuessed] = useState([])

  const mistakes = guessed.filter((letter) => !word.includes(letter)).length
  const isWon = [...word].every((letter) => guessed.includes(letter))
  const isLost = mistakes === MAX_MISTAKES

  const handleRestart = () => {
    setWord(pickWord())
    setGuessed([])
  }

  const getStatus = () => {
    if (isWon) return 'You saved the day'
    if (isLost) return `Out of guesses. The word was ${word}`
    return `Mistakes left: ${MAX_MISTAKES - mistakes}`
  }

  return (
    <div style={styles.container}>
      <p style={styles.word}>
        {[...word].map((letter) => (guessed.includes(letter) ? letter : '_')).join(' ')}
      </p>
      <p role="status">{getStatus()}</p>
      <div style={styles.letters}>
        {alphabet.map((letter) => (
          <button
            key={letter}
            type="button"
            disabled={guessed.includes(letter) || isWon || isLost}
            onClick={() => setGuessed([...guessed, letter])}
          >
            {letter}
          </button>
        ))}
      </div>
      {(isWon || isLost) && <button type="button" onClick={handleRestart}>Play again</button>}
    </div>
  )
}

const styles = {
  container: { maxWidth: 440, margin: '0 auto', textAlign: 'center' },
  word: { margin: 0, fontFamily: 'monospace', fontSize: 28 },
  letters: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginBottom: 16 },
}

export default Hangman
