import { useState } from 'react'
import { runSnippet, snippets } from './snippets'

const Snippet = ({ title, code, why }) => {
  const [lines, setLines] = useState(null)

  const run = () => {
    setLines([])
    runSnippet(code, (line) => setLines((previous) => [...previous, line]))
  }

  return (
    <section style={styles.snippet}>
      <h2 style={styles.title}>{title}</h2>
      <pre style={styles.code}>{code}</pre>
      {/* Once only, so timers from two runs never mix */}
      <button type="button" disabled={lines !== null} onClick={run}>Run it</button>
      {lines && <pre aria-label="Output" style={styles.output}>{lines.join('\n')}</pre>}
      <details style={styles.why}>
        <summary>Explain the answer</summary>
        <p>{why}</p>
      </details>
    </section>
  )
}

const OutputQuestions = () => (
  <>
    <p>What does each piece of code print, and in what order? Decide first, then run it.</p>
    {snippets.map((snippet) => <Snippet key={snippet.title} {...snippet} />)}
  </>
)

const styles = {
  snippet: { padding: '16px 0', borderBottom: '1px solid #ddd' },
  title: { margin: '0 0 8px', fontSize: 17 },
  code: { padding: 14, overflowX: 'auto', fontSize: 13, background: '#f1f4f3', borderRadius: 6 },
  output: { padding: 14, fontSize: 13, color: '#fff', background: '#17211f', borderRadius: 6 },
  why: { marginTop: 10 },
}

export default OutputQuestions
