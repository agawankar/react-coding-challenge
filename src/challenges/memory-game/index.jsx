import { useEffect, useState } from 'react'
import { createDeck } from './createDeck'

const MemoryGame = () => {
  const [deck, setDeck] = useState(createDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)

  // Leave a wrong pair visible for a moment, then turn it back over
  useEffect(() => {
    if (flipped.length < 2) return
    const timer = setTimeout(() => setFlipped([]), 800)
    return () => clearTimeout(timer)
  }, [flipped])

  const handleFlip = (index) => {
    if (flipped.length === 2) return
    if (flipped.length === 0) {
      setFlipped([index])
      return
    }

    setMoves(moves + 1)
    const [first] = flipped
    if (deck[first] === deck[index]) {
      setMatched([...matched, deck[index]])
      setFlipped([])
    } else {
      setFlipped([first, index])
    }
  }

  const handleRestart = () => {
    setDeck(createDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
  }

  const isWon = matched.length * 2 === deck.length

  return (
    <div style={styles.container}>
      <p role="status">{isWon ? `You won in ${moves} moves` : `Moves: ${moves}`}</p>
      <div style={styles.grid}>
        {deck.map((symbol, index) => {
          const isVisible = flipped.includes(index) || matched.includes(symbol)
          return (
            <button
              key={index}
              type="button"
              aria-label={`Card ${index + 1}${isVisible ? `, ${symbol}` : ''}`}
              style={{ ...styles.card, backgroundColor: isVisible ? 'white' : 'steelblue' }}
              onClick={() => !isVisible && handleFlip(index)}
            >
              {isVisible && symbol}
            </button>
          )
        })}
      </div>
      <button type="button" onClick={handleRestart}>Restart</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 340, margin: '0 auto', textAlign: 'center' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 },
  card: { aspectRatio: '1', padding: 0, fontSize: 30 },
}

export default MemoryGame
