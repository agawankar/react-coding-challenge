import { useEffect, useRef, useState } from 'react'
import { findMention } from './findMention'

const people = ['Aditi', 'Amal', 'Bruno', 'Chen', 'Devika', 'Elif', 'Farah']

const MentionInput = () => {
  const [text, setText] = useState('')
  const [mention, setMention] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [cursor, setCursor] = useState(null)
  const inputRef = useRef(null)

  const matches = mention
    ? people.filter((name) => name.toLowerCase().startsWith(mention.query.toLowerCase()))
    : []

  // Puts the cursor after an inserted name once the new text is on the page
  useEffect(() => {
    if (cursor === null) return
    inputRef.current.focus()
    inputRef.current.setSelectionRange(cursor, cursor)
  }, [cursor])

  const handleChange = (e) => {
    setText(e.target.value)
    setMention(findMention(e.target.value, e.target.selectionStart))
    setActiveIndex(0)
    setCursor(null)
  }

  const handleSelect = (name) => {
    const before = `${text.slice(0, mention.start)}@${name} `
    setText(before + text.slice(mention.end))
    setCursor(before.length)
    setMention(null)
  }

  const handleKeyDown = (e) => {
    if (matches.length === 0) return
    if (e.key === 'ArrowDown') setActiveIndex((activeIndex + 1) % matches.length)
    else if (e.key === 'ArrowUp') setActiveIndex((activeIndex - 1 + matches.length) % matches.length)
    else if (e.key === 'Enter') handleSelect(matches[activeIndex])
    else if (e.key === 'Escape') setMention(null)
    else return
    e.preventDefault()
  }

  return (
    <div style={styles.container}>
      <textarea
        ref={inputRef}
        rows={4}
        aria-label="Message"
        placeholder="Type @ to mention someone"
        style={styles.input}
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      {matches.map((name, index) => (
        <button
          key={name}
          type="button"
          style={index === activeIndex ? { ...styles.option, ...styles.active } : styles.option}
          onClick={() => handleSelect(name)}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

const styles = {
  container: { maxWidth: 420 },
  input: { display: 'block', width: '100%', marginBottom: 6 },
  option: { display: 'block', width: '100%', borderRadius: 0, textAlign: 'left' },
  active: { backgroundColor: '#dcefec' },
}

export default MentionInput
