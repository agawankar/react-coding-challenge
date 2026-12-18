import { useState } from 'react'
import JsonNode from './JsonNode'

const sample = `{
  "order": 1042,
  "paid": true,
  "customer": { "name": "Noor", "phone": null },
  "items": [
    { "name": "Desk lamp", "price": 1499 },
    { "name": "Notebook", "price": 120 }
  ]
}`

const parse = (text) => {
  try {
    return { data: JSON.parse(text) }
  } catch (error) {
    return { error: error.message }
  }
}

const JsonViewer = () => {
  const [text, setText] = useState(sample)
  const { data, error } = parse(text)

  return (
    <div style={styles.columns}>
      <textarea
        rows={12}
        aria-label="JSON"
        spellCheck={false}
        style={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div style={styles.output}>
        {error ? <p role="alert">{error}</p> : <JsonNode name="root" value={data} />}
      </div>
    </div>
  )
}

const styles = {
  columns: { display: 'flex', flexWrap: 'wrap', gap: 16 },
  input: { flex: '1 1 260px', minWidth: 0, fontFamily: 'monospace' },
  output: { flex: '1 1 260px', minWidth: 0, fontFamily: 'monospace', overflowWrap: 'anywhere' },
}

export default JsonViewer
