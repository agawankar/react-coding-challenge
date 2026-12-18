export const SIZE = 8
export const CELL_COUNT = SIZE * SIZE
export const MINE_COUNT = 9

const getNeighbours = (cell) => {
  const row = Math.floor(cell / SIZE)
  const column = cell % SIZE
  const neighbours = []
  for (let r = Math.max(0, row - 1); r <= Math.min(SIZE - 1, row + 1); r++) {
    for (let c = Math.max(0, column - 1); c <= Math.min(SIZE - 1, column + 1); c++) {
      if (r !== row || c !== column) neighbours.push(r * SIZE + c)
    }
  }
  return neighbours
}

export const placeMines = (safeCell) => {
  const mines = new Set()
  while (mines.size < MINE_COUNT) {
    const cell = Math.floor(Math.random() * CELL_COUNT)
    if (cell !== safeCell) mines.add(cell)
  }
  return [...mines]
}

export const countMines = (cell, mines) =>
  getNeighbours(cell).filter((neighbour) => mines.includes(neighbour)).length

// Opens a cell. If no mines touch it, opens its neighbours too, and so on.
export const reveal = (start, mines, revealed, flags) => {
  const opened = new Set(revealed)
  const queue = [start]

  while (queue.length > 0) {
    const cell = queue.pop()
    if (opened.has(cell) || flags.includes(cell)) continue
    opened.add(cell)
    if (!mines.includes(cell) && countMines(cell, mines) === 0) queue.push(...getNeighbours(cell))
  }
  return [...opened]
}
