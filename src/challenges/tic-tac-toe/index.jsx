import { useState } from 'react'
import { getWinner } from './board'

const emptyBoard = Array(9).fill(null)

const TicTacToe = () => {
  // Every board so far. The player, winner and draw all follow from it.
  const [history, setHistory] = useState([emptyBoard])
  const board = history.at(-1)
  const player = history.length % 2 === 1 ? 'X' : 'O'
  const winner = getWinner(board)
  const isDraw = !winner && board.every(Boolean)

  const play = (index) => {
    if (board[index] || winner) return
    setHistory([...history, board.with(index, player)])
  }

  const getStatus = () => {
    if (winner) return `${winner} wins`
    return isDraw ? 'Draw' : `${player} to play`
  }

  return (
    <div style={styles.game}>
      <p role="status">{getStatus()}</p>
      <div style={styles.board}>
        {board.map((mark, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Square ${index + 1}, ${mark ?? 'empty'}`}
            style={styles.square}
            onClick={() => play(index)}
          >
            {mark}
          </button>
        ))}
      </div>
      <div style={styles.actions}>
        <button type="button" disabled={history.length === 1} onClick={() => setHistory(history.slice(0, -1))}>
          Undo
        </button>
        <button type="button" disabled={history.length === 1} onClick={() => setHistory([emptyBoard])}>
          New game
        </button>
      </div>
    </div>
  )
}

const styles = {
  game: { width: 'fit-content', margin: '0 auto', textAlign: 'center' },
  board: { display: 'grid', gridTemplateColumns: 'repeat(3, 80px)', gap: 6 },
  square: { height: 80, padding: 0, fontSize: 32, fontWeight: 700 },
  actions: { display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 },
}

export default TicTacToe
