import { bugs } from './bugs'

const ReactBugs = () => (
  <>
    <p>Each piece of code has one bug that interviewers like to ask about. Find it before you open the answer.</p>
    {bugs.map(({ title, broken, fixed, why }) => (
      <section key={title} style={styles.bug}>
        <h2 style={styles.title}>{title}</h2>
        <pre style={styles.code}>{broken}</pre>
        <details>
          <summary>Show the fix</summary>
          <p>{why}</p>
          <pre style={styles.code}>{fixed}</pre>
        </details>
      </section>
    ))}
  </>
)

const styles = {
  bug: { padding: '16px 0', borderBottom: '1px solid #ddd' },
  title: { margin: '0 0 8px', fontSize: 17 },
  code: { padding: 14, overflowX: 'auto', fontSize: 13, background: '#f1f4f3', borderRadius: 6 },
}

export default ReactBugs
