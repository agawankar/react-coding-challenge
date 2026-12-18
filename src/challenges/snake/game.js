export const GRID_SIZE = 15

export const directions = {
  ArrowLeft: { symbol: '←', dx: -1, dy: 0 },
  ArrowUp: { symbol: '↑', dx: 0, dy: -1 },
  ArrowDown: { symbol: '↓', dx: 0, dy: 1 },
  ArrowRight: { symbol: '→', dx: 1, dy: 0 },
}

// Cells are numbered from left to right, top to bottom. The head comes first.
export const initialGame = {
  snake: [109, 108, 107],
  food: 115,
  moving: 'ArrowRight',
  turning: 'ArrowRight',
  status: 'ready',
}

const getNextHead = (head, { dx, dy }) => {
  const x = (head % GRID_SIZE) + dx
  const y = Math.floor(head / GRID_SIZE) + dy
  const isInside = x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE
  return isInside ? y * GRID_SIZE + x : null
}

const pickFood = (snake, random) => {
  const free = Array.from({ length: GRID_SIZE ** 2 }, (_, cell) => cell).filter(
    (cell) => !snake.includes(cell)
  )
  return free[Math.floor(random * free.length)]
}

const move = (game, random) => {
  const { snake, food, turning } = game
  const head = getNextHead(snake[0], directions[turning])
  const hasEaten = head === food
  // The tail moves out of the way unless the snake is growing
  const body = hasEaten ? snake : snake.slice(0, -1)

  if (head === null || body.includes(head)) return { ...game, status: 'over' }

  const moved = [head, ...body]
  return {
    ...game,
    snake: moved,
    moving: turning,
    food: hasEaten ? pickFood(moved, random) : food,
  }
}

export const reducer = (game, action) => {
  switch (action.type) {
    case 'start':
      return { ...initialGame, status: 'playing' }
    case 'turn': {
      // Compared with the last move, so two quick turns cannot reverse the snake
      const isReverse =
        directions[action.key].dx + directions[game.moving].dx === 0 &&
        directions[action.key].dy + directions[game.moving].dy === 0
      return isReverse ? game : { ...game, turning: action.key }
    }
    case 'tick':
      return game.status === 'playing' ? move(game, action.random) : game
    default:
      return game
  }
}
