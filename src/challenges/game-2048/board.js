const SIZE = 4

// The board is a flat list of 16 numbers, with 0 for an empty cell.
// Each direction lists its four lines, starting from the side tiles slide to.
const rows = [0, 1, 2, 3].map((row) => [0, 1, 2, 3].map((column) => row * SIZE + column))
const columns = [0, 1, 2, 3].map((column) => [0, 1, 2, 3].map((row) => row * SIZE + column))

export const directions = {
  ArrowLeft: rows,
  ArrowRight: rows.map((line) => line.toReversed()),
  ArrowUp: columns,
  ArrowDown: columns.map((line) => line.toReversed()),
}

// Slides one line towards its start. A merged tile does not merge again.
export const slide = (line) => {
  const tiles = line.filter(Boolean)
  const result = []
  let points = 0

  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] === tiles[i + 1]) {
      result.push(tiles[i] * 2)
      points += tiles[i] * 2
      i++
    } else {
      result.push(tiles[i])
    }
  }
  return { line: [...result, ...Array(SIZE - result.length).fill(0)], points }
}

export const move = (board, key) => {
  const next = [...board]
  let total = 0

  directions[key].forEach((cells) => {
    const { line, points } = slide(cells.map((cell) => board[cell]))
    cells.forEach((cell, i) => {
      next[cell] = line[i]
    })
    total += points
  })
  return { board: next, points: total, hasChanged: next.some((value, i) => value !== board[i]) }
}

export const canMove = (board) => Object.keys(directions).some((key) => move(board, key).hasChanged)

// Usually a 2, and a 4 one time in ten
export const addTile = (board) => {
  const empty = board.flatMap((value, index) => (value ? [] : [index]))
  const target = empty[Math.floor(Math.random() * empty.length)]
  const tile = Math.random() < 0.9 ? 2 : 4
  return board.map((value, index) => (index === target ? tile : value))
}

export const createBoard = () => addTile(addTile(Array(SIZE * SIZE).fill(0)))
