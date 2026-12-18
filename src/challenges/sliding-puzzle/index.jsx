import { useState } from 'react'
import { SIZE, isSolved, shuffle, slideTile } from './puzzle'

const SlidingPuzzle = () => {
  const [tiles, setTiles] = useState(shuffle)
  const [moves, setMoves] = useState(0)
  const solved = isSolved(tiles)

  const handleClick = (index) => {
    const next = slideTile(tiles, index)
    if (next === tiles || solved) return
    setTiles(next)
    setMoves(moves + 1)
  }

  const handleRestart = () => {
    setTiles(shuffle())
    setMoves(0)
  }

  return (
    <div style={styles.container}>
      <p role="status">{solved ? `Solved in ${moves} moves` : `Moves: ${moves}`}</p>
      <div style={styles.grid}>
        {tiles.map((tile, index) =>
          tile === 0 ? (
            <div key={tile} />
          ) : (
            <button key={tile} type="button" style={styles.tile} onClick={() => handleClick(index)}>
              {tile}
            </button>
          )
        )}
      </div>
      <button type="button" onClick={handleRestart}>Shuffle</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 270, margin: '0 auto', textAlign: 'center' },
  grid: {
    display: 'grid',
    gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
    gap: 4,
    marginBottom: 16,
    padding: 4,
    backgroundColor: '#ccc',
  },
  tile: { aspectRatio: '1', padding: 0, fontSize: 28 },
}

export default SlidingPuzzle
