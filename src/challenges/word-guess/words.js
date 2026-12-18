export const WORD_LENGTH = 5

const words = [
  'APPLE', 'BRICK', 'CHAIR', 'DANCE', 'EARTH', 'FLAME', 'GRAPE', 'HOUSE', 'LEMON', 'MUSIC',
  'OCEAN', 'PLANT', 'RIVER', 'SMILE', 'TABLE', 'WATER',
]

export const pickWord = () => words[Math.floor(Math.random() * words.length)]

export const scoreGuess = (guess, answer) => {
  const result = [...guess].map((letter, i) => (letter === answer[i] ? 'correct' : 'absent'))
  // Letters still unmatched, so a repeated letter is not marked more often than it occurs
  const remaining = [...answer].filter((letter, i) => letter !== guess[i])

  return result.map((score, i) => {
    const index = remaining.indexOf(guess[i])
    if (score === 'correct' || index === -1) return score
    remaining.splice(index, 1)
    return 'present'
  })
}
