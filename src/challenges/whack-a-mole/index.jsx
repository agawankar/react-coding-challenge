import { useEffect, useState } from 'react'

const HOLES = 9
const GAME_SECONDS = 20

const WhackAMole = () => {
  const [mole, setMole] = useState(null)
  const [score, setScore] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const isPlaying = secondsLeft > 0

  useEffect(() => {
    if (!isPlaying) return
    const moleTimer = setInterval(() => setMole(Math.floor(Math.random() * HOLES)), 800)
    const clock = setInterval(() => setSecondsLeft((prev) => prev - 1), 1000)
    return () => {
      clearInterval(moleTimer)
      clearInterval(clock)
    }
  }, [isPlaying])

  const handleStart = () => {
    setScore(0)
    setMole(null)
    setSecondsLeft(GAME_SECONDS)
  }

  const handleWhack = (index) => {
    if (!isPlaying || index !== mole) return
    setScore(score + 1)
    setMole(null)
  }

  return (
    <div style={styles.container}>
      <p>{`Score: ${score}. Time left: ${secondsLeft}s`}</p>
      <div style={styles.grid}>
        {Array.from({ length: HOLES }, (_, index) => {
          const hasMole = isPlaying && index === mole
          return (
            <button
              key={index}
              type="button"
              aria-label={hasMole ? 'Mole' : 'Empty hole'}
              style={styles.hole}
              onClick={() => handleWhack(index)}
            >
              {hasMole && '🐹'}
            </button>
          )
        })}
      </div>
      <button type="button" disabled={isPlaying} onClick={handleStart}>Start</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 320, margin: '0 auto', textAlign: 'center' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 },
  hole: { aspectRatio: '1', padding: 0, borderRadius: '50%', backgroundColor: '#d9c3a5', fontSize: 42 },
}

export default WhackAMole
