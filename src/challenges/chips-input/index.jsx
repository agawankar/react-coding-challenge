import { useState } from 'react'

const ChipsInput = () => {
  const [chips, setChips] = useState(['React', 'CSS'])
  const [input, setInput] = useState('')

  const addChip = () => {
    const name = input.trim()
    if (!name) return
    const exists = chips.some((chip) => chip.toLowerCase() === name.toLowerCase())
    if (!exists) setChips([...chips, name])
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addChip()
    } else if (e.key === 'Backspace' && input === '') {
      setChips(chips.slice(0, -1))
    }
  }

  return (
    <>
      <label htmlFor="skill">Skills</label>
      <div style={styles.box}>
        {chips.map((chip) => (
          <span key={chip} style={styles.chip}>
            {chip}
            <button
              type="button"
              aria-label={`Remove ${chip}`}
              style={styles.remove}
              onClick={() => setChips(chips.filter((item) => item !== chip))}
            >
              ✕
            </button>
          </span>
        ))}
        <input
          id="skill"
          type="text"
          placeholder="Type and press Enter"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </>
  )
}

const styles = {
  box: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    maxWidth: 480,
    marginTop: 6,
    padding: 8,
    border: '1px solid #aaa',
    borderRadius: 6,
  },
  chip: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '2px 10px',
    borderRadius: 16,
    backgroundColor: '#dcefec',
  },
  remove: { padding: 2, border: 0, background: 'none' },
}

export default ChipsInput
