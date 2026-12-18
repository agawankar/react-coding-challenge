import { useState } from 'react'

const GOAL = 5

const moves = {
  rock: { icon: '🪨', beats: 'scissors' },
  paper: { icon: '📄', beats: 'rock' },
  scissors: { icon: '✂️', beats: 'paper' },
}

const names = Object.keys(moves)

const pickMove = () => names[Math.floor(Math.random() * names.length)]

const getResult = ({ you, computer }) => {
  if (you === computer) return 'draw'
  return moves[you].beats === computer ? 'win' : 'loss'
}

const RockPaperScissors = () => {
  const [rounds, setRounds] = useState([])

  const wins = rounds.filter((round) => getResult(round) === 'win').length
  const losses = rounds.filter((round) => getResult(round) === 'loss').length
  const isOver = wins === GOAL || losses === GOAL
  const last = rounds.at(-1)

  const handlePlay = (you) => {
    setRounds([...rounds, { you, computer: pickMove() }])
  }

  const messages = { win: 'You win this round', loss: 'The computer wins this round', draw: 'A draw' }

  return (
    <div style={styles.container}>
      <p>{`You ${wins}, computer ${losses}`}</p>
      {names.map((name) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          disabled={isOver}
          style={styles.move}
          onClick={() => handlePlay(name)}
        >
          {moves[name].icon}
        </button>
      ))}
      {last && (
        <p role="status">
          {`${moves[last.you].icon} against ${moves[last.computer].icon}. ${messages[getResult(last)]}.`}
        </p>
      )}
      {isOver && (
        <>
          <p>{wins === GOAL ? 'You won the game' : 'The computer won the game'}</p>
          <button type="button" onClick={() => setRounds([])}>Play again</button>
        </>
      )}
    </div>
  )
}

const styles = {
  container: { textAlign: 'center' },
  move: { margin: 6, fontSize: 40 },
}

export default RockPaperScissors
