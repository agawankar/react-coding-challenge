import { useId, useMemo, useState } from 'react'

const MAX_VISIBLE = 50

const SearchableDropdown = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const id = useId()

  // Arrow keys re-render this component, but do not need a new search
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase()
    return options.filter((option) => option.toLowerCase().includes(term))
  }, [options, query])
  const visible = matches.slice(0, MAX_VISIBLE)

  const open = () => {
    setIsOpen(true)
    setQuery('')
    setActiveIndex(0)
  }

  const handleSelect = (option) => {
    onChange(option)
    setIsOpen(false)
  }

  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        e.preventDefault()
        open()
      }
      return
    }
    if (e.key === 'ArrowDown') setActiveIndex(Math.min(activeIndex + 1, visible.length - 1))
    else if (e.key === 'ArrowUp') setActiveIndex(Math.max(activeIndex - 1, 0))
    else if (e.key === 'Enter' && visible[activeIndex]) handleSelect(visible[activeIndex])
    else if (e.key === 'Escape') setIsOpen(false)
    else return
    e.preventDefault()
  }

  return (
    <div style={styles.container}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-activedescendant={isOpen && visible.length > 0 ? `${id}-${activeIndex}` : undefined}
        autoComplete="off"
        placeholder={value ?? 'Choose or search'}
        style={styles.input}
        value={isOpen ? query : (value ?? '')}
        onClick={() => !isOpen && open()}
        onChange={(e) => {
          setIsOpen(true)
          setQuery(e.target.value)
          setActiveIndex(0)
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setIsOpen(false)}
      />
      {isOpen && (
        // Keeps focus in the input, so a click lands before the list closes
        <div style={styles.panel} onMouseDown={(e) => e.preventDefault()}>
          <div role="listbox" id={`${id}-list`} aria-label={label}>
            {visible.map((option, index) => (
              <div
                key={option}
                id={`${id}-${index}`}
                role="option"
                aria-selected={option === value}
                // Brings the active option into view as the arrow keys move
                ref={index === activeIndex ? (el) => el?.scrollIntoView?.({ block: 'nearest' }) : undefined}
                style={index === activeIndex ? { ...styles.option, ...styles.active } : styles.option}
                onClick={() => handleSelect(option)}
              >
                {option}
              </div>
            ))}
          </div>
          {matches.length === 0 && <p style={styles.note}>No matches</p>}
          {matches.length > MAX_VISIBLE && (
            <p style={styles.note}>{`${matches.length - MAX_VISIBLE} more. Type to narrow the list.`}</p>
          )}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: { position: 'relative', display: 'grid', gap: 4, maxWidth: 320 },
  input: { width: '100%' },
  panel: { maxHeight: 220, overflowY: 'auto', border: '1px solid #aaa', borderRadius: 6 },
  option: { padding: '8px 10px', cursor: 'pointer' },
  active: { backgroundColor: '#dcefec' },
  note: { margin: 0, padding: '8px 10px', fontSize: 14, color: '#555' },
}

export default SearchableDropdown
