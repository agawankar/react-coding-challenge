import { useState } from 'react'
import { COLUMNS, ROWS, dropDisc, emptyBoard, getWinner } from './board'

const ConnectFour = () => {
  const [board, setBoard] = useState(emptyBoard)

  const discCount = board.flat().filter(Boolean).length
  const player = discCount % 2 === 0 ? 'red' : 'gold'
  const winner = getWinner(board)
  const isDraw = !winner && discCount === ROWS * COLUMNS

  const getStatus = () => {
    if (winner) return `${winner} wins`
    if (isDraw) return 'It is a draw'
    return `${player} to play`
  }

  return (
    <div style={styles.container}>
      <p role="status">{getStatus()}</p>
      <div style={styles.board}>
        {Array.from({ length: COLUMNS }, (_, column) => (
          <button
            key={column}
            type="button"
            aria-label={`Drop in column ${column + 1}`}
            style={styles.drop}
            disabled={Boolean(winner || board[0][column])}
            onClick={() => setBoard(dropDisc(board, column, player))}
          >
            ↓
          </button>
        ))}
        {board.flat().map((disc, index) => (
          <div key={index} style={{ ...styles.cell, backgroundColor: disc ?? 'white' }} />
        ))}
      </div>
      <button type="button" onClick={() => setBoard(emptyBoard)}>Restart</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 400, margin: '0 auto', textAlign: 'center' },
  board: {
    display: 'grid',
    gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`,
    gap: 6,
    marginBottom: 16,
    padding: 10,
    backgroundColor: 'steelblue',
    borderRadius: 8,
  },
  drop: { padding: '6px 0' },
  cell: { aspectRatio: '1', borderRadius: '50%' },
}

export default ConnectFour
