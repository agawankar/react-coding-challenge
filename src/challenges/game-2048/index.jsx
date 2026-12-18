import { useEffect, useState } from 'react'
import { addTile, canMove, createBoard, directions, move } from './board'

const colors = {
  2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b',
}

const Game2048 = () => {
  const [board, setBoard] = useState(createBoard)
  const [score, setScore] = useState(0)

  const hasWon = board.includes(2048)
  const isOver = !canMove(board)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!directions[e.key]) return
      e.preventDefault()
      const result = move(board, e.key)
      if (!result.hasChanged) return
      setBoard(addTile(result.board))
      setScore(score + result.points)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [board, score])

  const handleRestart = () => {
    setBoard(createBoard())
    setScore(0)
  }

  return (
    <div style={styles.container}>
      <p role="status">
        {isOver ? 'No moves left. ' : hasWon ? 'You reached 2048. ' : ''}Score: {score}
      </p>
      <div style={styles.grid}>
        {board.map((value, index) => (
          <div key={index} style={{ ...styles.tile, backgroundColor: colors[value] ?? (value ? '#edc22e' : '#cdc1b4') }}>
            {value || ''}
          </div>
        ))}
      </div>
      <p>Use the arrow keys</p>
      <button type="button" onClick={handleRestart}>Restart</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 320, margin: '0 auto', textAlign: 'center' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 8,
    padding: 8,
    backgroundColor: '#bbada0',
  },
  tile: { display: 'grid', placeItems: 'center', aspectRatio: '1', fontSize: 24, fontWeight: 'bold' },
}

export default Game2048
