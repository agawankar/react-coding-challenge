import { existsSync, readdirSync } from 'node:fs'
import { fireEvent, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { splitBill } from '../challenges/bill-splitter/splitBill'
import { getMonthCells } from '../challenges/calendar/getMonthCells'
import { formatCard, isValidCard } from '../challenges/card-input/card'
import { dropDisc, emptyBoard, getWinner } from '../challenges/connect-four/board'
import { parseCsv } from '../challenges/csv-table/parseCsv'
import { canMove, move, slide } from '../challenges/game-2048/board'
import { getLongestStreak } from '../challenges/habit-tracker/getLongestStreak'
import { parseBlocks, parseInline } from '../challenges/markdown-preview/parseMarkdown'
import { findMention } from '../challenges/mention-input/findMention'
import { CELL_COUNT, MINE_COUNT, placeMines, reveal } from '../challenges/minesweeper/board'
import { shorten } from '../challenges/read-more/shorten'
import { challenges } from '../challenges/registry'
import { isSolved, shuffle, slideTile } from '../challenges/sliding-puzzle/puzzle'
import { initialGame, reducer } from '../challenges/snake/game'
import { getWinner as getTicTacToeWinner } from '../challenges/tic-tac-toe/board'
import { runSnippet, snippets } from '../challenges/output-questions/snippets'
import { settle } from '../lib/runPage'
import { splitByMatch } from '../challenges/text-highlighter/splitByMatch'
import { scoreGuess } from '../challenges/word-guess/words'

const entries = import.meta.glob('../challenges/*/index.jsx', { eager: true, import: 'default' })

const open = (slug) => {
  const Challenge = entries[`../challenges/${slug}/index.jsx`]
  return render(<StrictMode><Challenge /></StrictMode>)
}

test('every challenge folder is listed once', () => {
  const folders = readdirSync('src/challenges', { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
  expect(challenges.map(({ slug }) => slug).sort()).toEqual(folders.sort())
})

describe('every challenge renders without errors', () => {
  let consoleError
  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error')
  })
  afterEach(() => consoleError.mockRestore())

  test.each(challenges.map(({ slug }) => slug))('%s', (slug) => {
    const { container } = open(slug)
    expect(container).not.toBeEmptyDOMElement()
    expect(consoleError).not.toHaveBeenCalled()
  })
})

test.each(
  challenges
    .filter(({ slug, category }) =>
      ['HTML', 'JavaScript Questions'].includes(category) ||
      // This topic also has React demos and theory, which have no checks
      (category === 'Interview Practice' && existsSync(`src/challenges/${slug}/solution.js`))
    )
    .map(({ slug }) => slug)
)('%s passes its own checks', async (slug) => {
  open(slug)
  const status = await screen.findByRole('status')
  const [, passed, total] = /^(\d+) of (\d+) checks passed/.exec(status.textContent)
  expect(Number(total)).toBeGreaterThan(2)
  expect(passed, document.body.textContent).toBe(total)
})

test('call stack steps end in the order the real code runs', async () => {
  open('call-stack')
  const next = screen.getByRole('button', { name: 'Next' })
  while (!next.disabled) fireEvent.click(next)
  const steps = [...screen.getByText('Console').nextSibling.children].map((item) => item.textContent)

  fireEvent.click(screen.getByRole('button', { name: 'Run the real code' }))
  await vi.waitFor(() =>
    expect(screen.getByTestId('real-output')).toHaveTextContent(steps.join(' → '))
  )
  expect(steps).toEqual(['start', 'hello', 'end', 'promise', 'timeout'])
})

test.each(snippets)('output question: $title', async ({ code, answer }) => {
  const lines = []
  runSnippet(code, (line) => lines.push(line))
  await vi.waitFor(() => expect(lines).toEqual(answer))
  // Nothing more is printed afterwards
  await settle()
  expect(lines).toEqual(answer)
})

test('a reply can be added to a nested comment', () => {
  open('nested-comments')
  fireEvent.click(screen.getAllByRole('button', { name: 'Reply' })[2])
  fireEvent.change(screen.getByLabelText('Reply to Meera'), { target: { value: 'Thank you' } })
  fireEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(screen.getByText('Thank you')).toBeVisible()
  expect(screen.getAllByRole('button', { name: /^Hide replies/ })).toHaveLength(3)
})

describe('logic', () => {
  test('tic-tac-toe finds rows, columns and diagonals', () => {
    expect(getTicTacToeWinner([...'XXX', ...Array(6).fill(null)])).toBe('X')
    expect(getTicTacToeWinner(['O', null, null, 'O', null, null, 'O', null, null])).toBe('O')
    expect(getTicTacToeWinner([null, null, 'X', null, 'X', null, 'X', null, null])).toBe('X')
    expect(getTicTacToeWinner([...'XOXXOOOXX'])).toBeNull()
  })

  test('bill shares always add up to the total', () => {
    expect(splitBill(1000, 10, 3)).toEqual({
      total: 110000,
      shares: [{ amount: 36667, count: 2 }, { amount: 36666, count: 1 }],
    })
    for (const [bill, tip, people] of [[99.99, 5, 7], [0.1, 15, 4], [1234.56, 10, 11], [-5, 0, 2]]) {
      const { total, shares } = splitBill(bill, tip, people)
      expect(shares.reduce((sum, { amount, count }) => sum + amount * count, 0)).toBe(total)
      expect(shares.reduce((sum, { count }) => sum + count, 0)).toBe(people)
    }
  })

  test('calendar pads the first week and handles leap years', () => {
    const cells = getMonthCells(new Date(2024, 1, 1))
    expect(cells.filter(Boolean)).toHaveLength(29)
    expect(cells[3]).toBeNull()
    expect(cells[4].getDate()).toBe(1)
  })

  test('card numbers are grouped and checked', () => {
    expect(formatCard('42424')).toBe('4242 4')
    expect(formatCard('4242')).toBe('4242')
    expect(isValidCard('4242424242424242')).toBe(true)
    expect(isValidCard('4242424242424224')).toBe(false)
  })

  test('connect four finds horizontal, vertical and diagonal wins', () => {
    const play = (columns) =>
      columns.reduce((board, column, i) => dropDisc(board, column, i % 2 ? 'gold' : 'red'), emptyBoard)
    expect(getWinner(play([0, 0, 1, 1, 2, 2]))).toBeNull()
    expect(getWinner(play([0, 0, 1, 1, 2, 2, 3]))).toBe('red')
    expect(getWinner(play([0, 1, 0, 1, 0, 1, 0]))).toBe('red')
    expect(getWinner(play([0, 1, 1, 2, 2, 3, 2, 3, 3, 6, 3]))).toBe('red')
  })

  test('csv handles quotes, commas, line breaks and blank lines', () => {
    expect(parseCsv('a,b\r\n"x, y","say ""hi"""\n\n"two\nlines",\n')).toEqual([
      ['a', 'b'],
      ['x, y', 'say "hi"'],
      ['two\nlines', ''],
    ])
    expect(parseCsv('')).toEqual([])
  })

  test('2048 merges each tile once', () => {
    expect(slide([2, 2, 2, 2])).toEqual({ line: [4, 4, 0, 0], points: 8 })
    expect(slide([4, 0, 2, 2])).toEqual({ line: [4, 4, 0, 0], points: 4 })
    const board = [2, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    expect(move(board, 'ArrowDown').board[12]).toBe(4)
    expect(move(board, 'ArrowLeft').hasChanged).toBe(false)
    expect(canMove([2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2])).toBe(false)
  })

  test('habit streaks use the longest run', () => {
    expect(getLongestStreak([true, false, true, true, false])).toBe(2)
    expect(getLongestStreak([])).toBe(0)
  })

  test('markdown is parsed without accepting unsafe links', () => {
    expect(parseBlocks('# Hi\n\n- a\n- b\n\none\ntwo')).toEqual([
      { type: 'heading', level: 1, text: 'Hi' },
      { type: 'list', items: ['a', 'b'] },
      { type: 'paragraph', text: 'one two' },
    ])
    expect(parseInline('a **b** *c*').map(({ type }) => type)).toEqual(['text', 'bold', 'text', 'italic'])
    expect(parseInline('[x](javascript:alert(1))')).toEqual([
      { type: 'text', text: '[x](javascript:alert(1))' },
    ])
  })

  test('mentions are found only at the start of a word', () => {
    expect(findMention('hi @de', 6)).toEqual({ query: 'de', start: 3, end: 6 })
    expect(findMention('me@site', 7)).toBeNull()
    expect(findMention('@a done', 7)).toBeNull()
  })

  test('minesweeper keeps the first cell safe and opens empty areas', () => {
    for (let i = 0; i < 50; i++) {
      const mines = placeMines(0)
      expect(mines).toHaveLength(MINE_COUNT)
      expect(mines).not.toContain(0)
    }
    expect(reveal(0, [63], [], [])).toHaveLength(CELL_COUNT - 1)
    expect(reveal(62, [63], [], [])).toEqual([62])
  })

  test('text is shortened between words', () => {
    expect(shorten('one two three', 7)).toBe('one two…')
    expect(shorten('one two three', 9)).toBe('one two…')
    expect(shorten('short', 10)).toBe('short')
  })

  test('sliding puzzles start unsolved and only neighbours move', () => {
    const tiles = [1, 2, 3, 4, 5, 6, 7, 0, 8]
    expect(isSolved(slideTile(tiles, 8))).toBe(true)
    expect(slideTile(tiles, 0)).toBe(tiles)
    for (let i = 0; i < 50; i++) expect(isSolved(shuffle())).toBe(false)
  })

  test('snake grows, cannot reverse and dies at the wall', () => {
    const tick = (game) => reducer(game, { type: 'tick', random: 0 })
    let game = reducer(initialGame, { type: 'start' })
    game = reducer(game, { type: 'turn', key: 'ArrowLeft' })
    expect(game.turning).toBe('ArrowRight')
    for (let i = 0; i < 6; i++) game = tick(game)
    expect(game.snake).toHaveLength(4)
    expect(game.food).toBe(0)
    for (let i = 0; i < 5; i++) game = tick(game)
    expect(game.status).toBe('over')
  })

  test('search text is not treated as a pattern', () => {
    const matches = (text, query) =>
      splitByMatch(text, query).filter(({ isMatch }) => isMatch).map((part) => part.text)
    expect(matches('Tide, tide', 'tide')).toEqual(['Tide', 'tide'])
    expect(matches('a (b) a.b', '(')).toEqual(['('])
    expect(matches('a (b) a.b', '.')).toEqual(['.'])
    expect(matches('abc', '')).toEqual([])
  })

  test('word guess does not over-count repeated letters', () => {
    expect(scoreGuess('EERIE', 'LEMON')).toEqual(['absent', 'correct', 'absent', 'absent', 'absent'])
    expect(scoreGuess('LLAMA', 'TABLE')).toEqual(['present', 'absent', 'present', 'absent', 'absent'])
  })
})

test('nested checkboxes keep parents and children in step', () => {
  open('nested-checkboxes')
  const content = screen.getByRole('checkbox', { name: 'Content' })
  expect(content).toBePartiallyChecked()
  fireEvent.click(content)
  expect(screen.getByRole('checkbox', { name: 'Write posts' })).toBeChecked()
  fireEvent.click(screen.getByRole('checkbox', { name: 'Moderate comments' }))
  expect(content).toBePartiallyChecked()
  expect(screen.getByRole('checkbox', { name: 'Posts' })).toBeChecked()
})
