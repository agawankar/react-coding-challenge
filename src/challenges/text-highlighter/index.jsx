import { useState } from 'react'
import { splitByMatch } from './splitByMatch'

const passage =
  'The tide comes in twice a day. At high tide the path to the island is under water, so check the tide table before you set out. If the tide turns while you are crossing, walk back (do not run).'

const TextHighlighter = () => {
  const [query, setQuery] = useState('tide')
  const parts = splitByMatch(passage, query)
  const count = parts.filter(({ isMatch }) => isMatch).length

  return (
    <>
      <input
        type="search"
        placeholder="Find in text"
        aria-label="Find in text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>{`${count} ${count === 1 ? 'match' : 'matches'}`}</p>
      <p style={styles.passage}>
        {parts.map(({ text, isMatch }, index) =>
          isMatch ? <mark key={index}>{text}</mark> : <span key={index}>{text}</span>
        )}
      </p>
    </>
  )
}

const styles = {
  passage: { maxWidth: 560 },
}

export default TextHighlighter
