export const ROWS = 6
export const COLUMNS = 7

export const emptyBoard = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(null))

// Places a disc in the lowest empty cell of a column
export const dropDisc = (board, column, player) => {
  const row = board.findLastIndex((cells) => cells[column] === null)
  return board.map((cells, r) =>
    r === row ? cells.map((cell, c) => (c === column ? player : cell)) : cells
  )
}

// Right, down and both diagonals. The opposite directions would repeat these.
const directions = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
]

export const getWinner = (board) => {
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const player = board[row][column]
      if (!player) continue
      const isWin = directions.some(([dr, dc]) =>
        [1, 2, 3].every((step) => board[row + dr * step]?.[column + dc * step] === player)
      )
      if (isWin) return player
    }
  }
  return null
}
