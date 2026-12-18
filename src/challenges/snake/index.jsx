import { useEffect, useReducer } from 'react'
import { GRID_SIZE, directions, initialGame, reducer } from './game'

const Snake = () => {
  const [game, dispatch] = useReducer(reducer, initialGame)
  const { snake, food, status } = game
  const isPlaying = status === 'playing'

  useEffect(() => {
    if (!isPlaying) return
    // The random number comes from outside because reducers must be pure
    const interval = setInterval(() => dispatch({ type: 'tick', random: Math.random() }), 140)
    const handleKeyDown = (e) => {
      if (!directions[e.key]) return
      e.preventDefault()
      dispatch({ type: 'turn', key: e.key })
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      clearInterval(interval)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isPlaying])

  const getColor = (cell) => {
    if (cell === snake[0]) return 'darkgreen'
    if (snake.includes(cell)) return 'mediumseagreen'
    return cell === food ? 'crimson' : '#f1f1f1'
  }

  return (
    <div style={styles.container}>
      <p role="status">
        {status === 'over' ? 'Game over. ' : ''}Score: {snake.length - initialGame.snake.length}
      </p>
      <div style={styles.grid}>
        {Array.from({ length: GRID_SIZE ** 2 }, (_, cell) => (
          <div key={cell} style={{ aspectRatio: '1', backgroundColor: getColor(cell) }} />
        ))}
      </div>
      {!isPlaying && (
        <button type="button" onClick={() => dispatch({ type: 'start' })}>
          {status === 'over' ? 'Play again' : 'Start'}
        </button>
      )}
      <div style={styles.controls}>
        {Object.entries(directions).map(([key, { symbol }]) => (
          <button
            key={key}
            type="button"
            aria-label={key}
            disabled={!isPlaying}
            onClick={() => dispatch({ type: 'turn', key })}
          >
            {symbol}
          </button>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: { maxWidth: 360, margin: '0 auto', textAlign: 'center' },
  grid: {
    display: 'grid',
    gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
    gap: 1,
    marginBottom: 14,
    border: '2px solid #333',
  },
  controls: { display: 'flex', justifyContent: 'center', gap: 6, marginTop: 12 },
}

export default Snake
