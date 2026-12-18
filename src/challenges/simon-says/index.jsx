import { useEffect, useState } from 'react'

const colors = ['crimson', 'seagreen', 'royalblue', 'goldenrod']

const randomColor = () => colors[Math.floor(Math.random() * colors.length)]

const SimonSays = () => {
  const [sequence, setSequence] = useState([])
  const [phase, setPhase] = useState('ready')
  const [litColor, setLitColor] = useState(null)
  const [position, setPosition] = useState(0)

  // Play the sequence, with a gap so repeated colors can be told apart
  useEffect(() => {
    if (phase !== 'showing') return
    const timers = sequence.flatMap((color, index) => [
      setTimeout(() => setLitColor(color), index * 600 + 400),
      setTimeout(() => setLitColor(null), index * 600 + 800),
    ])
    timers.push(setTimeout(() => setPhase('repeating'), sequence.length * 600 + 250))
    return () => timers.forEach(clearTimeout)
  }, [phase, sequence])

  const handleStart = () => {
    setSequence([randomColor()])
    setPosition(0)
    setPhase('showing')
  }

  const handleClick = (color) => {
    if (color !== sequence[position]) {
      setPhase('over')
    } else if (position === sequence.length - 1) {
      setSequence([...sequence, randomColor()])
      setPosition(0)
      setPhase('showing')
    } else {
      setPosition(position + 1)
    }
  }

  const messages = {
    ready: 'Watch the colors, then repeat them',
    showing: `Round ${sequence.length}: watch`,
    repeating: `Round ${sequence.length}: your turn`,
    over: `Wrong color. You finished ${sequence.length - 1} rounds.`,
  }

  return (
    <div style={styles.container}>
      <p role="status">{messages[phase]}</p>
      <div style={styles.grid}>
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            aria-label={color}
            data-lit={color === litColor}
            disabled={phase !== 'repeating'}
            style={{
              ...styles.pad,
              backgroundColor: color,
              opacity: phase === 'repeating' || color === litColor ? 1 : 0.35,
            }}
            onClick={() => handleClick(color)}
          />
        ))}
      </div>
      {(phase === 'ready' || phase === 'over') && (
        <button type="button" onClick={handleStart}>Start</button>
      )}
    </div>
  )
}

const styles = {
  container: { maxWidth: 260, margin: '0 auto', textAlign: 'center' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 },
  pad: { aspectRatio: '1' },
}

export default SimonSays
