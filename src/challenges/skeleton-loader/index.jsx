import { useEffect, useState } from 'react'

const articles = [
  { id: 1, title: 'Growing herbs indoors', summary: 'Basil and mint need less light than you think.' },
  { id: 2, title: 'A weekend in Hampi', summary: 'Two days of boulders, temples and bicycles.' },
  { id: 3, title: 'Fixing a squeaky door', summary: 'All it takes is a candle and five minutes.' },
]

const SkeletonLoader = () => {
  const [isLoading, setIsLoading] = useState(true)

  // Stands in for a request
  useEffect(() => {
    if (!isLoading) return
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [isLoading])

  return (
    <div aria-busy={isLoading}>
      {articles.map(({ id, title, summary }) => (
        <div key={id} style={styles.card}>
          {isLoading ? (
            <>
              <div style={{ ...styles.placeholder, width: '40%' }} />
              <div style={{ ...styles.placeholder, width: '75%' }} />
            </>
          ) : (
            <>
              <strong style={styles.line}>{title}</strong>
              <span style={styles.line}>{summary}</span>
            </>
          )}
        </div>
      ))}
      <button type="button" disabled={isLoading} onClick={() => setIsLoading(true)}>Reload</button>
    </div>
  )
}

// A placeholder takes the same height as a line, so nothing jumps
const styles = {
  card: { maxWidth: 480, marginBottom: 12, padding: 14, border: '1px solid #ddd', borderRadius: 6 },
  line: { display: 'block', height: 24, marginBottom: 6 },
  placeholder: { height: 24, marginBottom: 6, borderRadius: 4, backgroundColor: '#e4e4e4' },
}

export default SkeletonLoader
