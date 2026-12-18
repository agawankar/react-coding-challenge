import { useState } from 'react'

const LIMIT = 120
const WARNING = 20

const CharacterCounter = () => {
  const [text, setText] = useState('')

  // Spreading counts most emoji as one character. text.length counts them as two.
  const remaining = LIMIT - [...text].length

  const getColor = () => {
    if (remaining < 0) return 'crimson'
    return remaining <= WARNING ? 'darkorange' : 'inherit'
  }

  return (
    <div style={styles.container}>
      <textarea
        rows={4}
        aria-label="Post"
        placeholder="What is happening?"
        style={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p style={{ color: getColor() }}>
        {remaining >= 0 ? `${remaining} characters left` : `${-remaining} characters over the limit`}
      </p>
      <button type="button" disabled={!text.trim() || remaining < 0} onClick={() => setText('')}>
        Post
      </button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 420 },
  input: { display: 'block', width: '100%' },
}

export default CharacterCounter
