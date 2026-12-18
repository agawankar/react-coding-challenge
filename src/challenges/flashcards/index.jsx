import { useState } from 'react'

const cards = [
  { front: 'What is a closure?', back: 'A function that remembers the variables around it.' },
  { front: 'What does === compare?', back: 'Both value and type, without converting either.' },
  { front: 'When does a microtask run?', back: 'After the current code, before the next task.' },
  { front: 'What does a pure function avoid?', back: 'Side effects, and results that vary for the same input.' },
]

const Flashcards = () => {
  // The first card is the one on screen
  const [queue, setQueue] = useState(cards)
  const [isFlipped, setIsFlipped] = useState(false)
  const [card, ...rest] = queue

  const handleAnswer = (knewIt) => {
    // A missed card goes to the back of the queue
    setQueue(knewIt ? rest : [...rest, card])
    setIsFlipped(false)
  }

  if (!card) {
    return (
      <>
        <p role="status">You know every card</p>
        <button type="button" onClick={() => setQueue(cards)}>Start again</button>
      </>
    )
  }

  return (
    <div style={styles.container}>
      <p>{queue.length} left</p>
      <button type="button" style={styles.card} onClick={() => setIsFlipped(!isFlipped)}>
        {isFlipped ? card.back : card.front}
      </button>
      {isFlipped ? (
        <div style={styles.answers}>
          <button type="button" onClick={() => handleAnswer(false)}>Show it again later</button>
          <button type="button" onClick={() => handleAnswer(true)}>I knew it</button>
        </div>
      ) : (
        <p>Choose the card to flip it</p>
      )}
    </div>
  )
}

const styles = {
  container: { maxWidth: 380, margin: '0 auto', textAlign: 'center' },
  card: { width: '100%', minHeight: 170, padding: 20, fontSize: 20 },
  answers: { display: 'flex', justifyContent: 'center', gap: 8, marginTop: 14 },
}

export default Flashcards
