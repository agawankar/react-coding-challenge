import { useState } from 'react'

const InlineEdit = ({ label, value, onSave }) => {
  // null while the text is only being shown
  const [draft, setDraft] = useState(null)

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setDraft(null)
    if (e.key === 'Enter') {
      if (draft.trim()) onSave(draft.trim())
      setDraft(null)
    }
  }

  if (draft === null) {
    return (
      <button type="button" aria-label={`Edit ${label}`} style={styles.value} onClick={() => setDraft(value)}>
        {value}
      </button>
    )
  }

  return (
    <input
      type="text"
      aria-label={label}
      autoFocus
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={() => setDraft(null)}
    />
  )
}

const styles = {
  value: { border: '1px dashed #aaa', background: 'none', fontSize: 16 },
}

export default InlineEdit
