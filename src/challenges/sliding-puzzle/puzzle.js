export const SIZE = 3

// 0 is the empty space
const solvedTiles = [1, 2, 3, 4, 5, 6, 7, 8, 0]

export const isSolved = (tiles) => tiles.every((tile, index) => tile === solvedTiles[index])

const areNeighbours = (a, b) => {
  const rowGap = Math.abs(Math.floor(a / SIZE) - Math.floor(b / SIZE))
  const columnGap = Math.abs((a % SIZE) - (b % SIZE))
  return rowGap + columnGap === 1
}

// Returns the same array when the tile cannot move
export const slideTile = (tiles, index) => {
  const empty = tiles.indexOf(0)
  if (!areNeighbours(index, empty)) return tiles
  return tiles.map((tile, i) => {
    if (i === empty) return tiles[index]
    return i === index ? 0 : tile
  })
}

// Half of all random orders cannot be solved. Making random moves from the
// solved position always gives one that can.
export const shuffle = () => {
  let tiles = solvedTiles
  for (let i = 0; i < 200 || isSolved(tiles); i++) {
    tiles = slideTile(tiles, Math.floor(Math.random() * tiles.length))
  }
  return tiles
}
