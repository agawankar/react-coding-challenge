import { useState } from 'react'
import { CELL_COUNT, MINE_COUNT, SIZE, countMines, placeMines, reveal } from './board'

const Minesweeper = () => {
  // Mines are placed on the first click, so it is always safe
  const [mines, setMines] = useState(null)
  const [revealed, setRevealed] = useState([])
  const [flags, setFlags] = useState([])

  const isLost = revealed.some((cell) => mines.includes(cell))
  const isWon = !isLost && revealed.length === CELL_COUNT - MINE_COUNT
  const isOver = isLost || isWon

  const handleReveal = (cell) => {
    if (isOver || flags.includes(cell) || revealed.includes(cell)) return
    const currentMines = mines ?? placeMines(cell)
    setMines(currentMines)
    setRevealed(reveal(cell, currentMines, revealed, flags))
  }

  const handleFlag = (e, cell) => {
    e.preventDefault()
    if (isOver || revealed.includes(cell)) return
    setFlags(flags.includes(cell) ? flags.filter((flag) => flag !== cell) : [...flags, cell])
  }

  const handleRestart = () => {
    setMines(null)
    setRevealed([])
    setFlags([])
  }

  const getContent = (cell) => {
    if (isLost && mines.includes(cell)) return '💣'
    if (revealed.includes(cell)) return countMines(cell, mines) || ''
    return flags.includes(cell) ? '🚩' : ''
  }

  const getStatus = () => {
    if (isLost) return 'You hit a mine'
    if (isWon) return 'You cleared the board'
    return `Mines left: ${MINE_COUNT - flags.length}`
  }

  return (
    <div style={styles.container}>
      <p role="status">{getStatus()}</p>
      <div style={styles.grid}>
        {Array.from({ length: CELL_COUNT }, (_, cell) => {
          const isRevealed = revealed.includes(cell)
          const content = getContent(cell)
          return (
            <button
              key={cell}
              type="button"
              aria-label={`Cell ${cell + 1}, ${isRevealed ? content || 'empty' : content || 'hidden'}`}
              style={{ ...styles.cell, backgroundColor: isRevealed ? 'white' : '#c3cfd9' }}
              onClick={() => handleReveal(cell)}
              onContextMenu={(e) => handleFlag(e, cell)}
            >
              {content}
            </button>
          )
        })}
      </div>
      <p>Click to open a cell. Right-click to flag it.</p>
      <button type="button" onClick={handleRestart}>Restart</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 340, margin: '0 auto', textAlign: 'center' },
  grid: { display: 'grid', gridTemplateColumns: `repeat(${SIZE}, 1fr)`, gap: 2 },
  cell: { aspectRatio: '1', padding: 0, borderRadius: 2, fontWeight: 'bold' },
}

export default Minesweeper
