import { useState } from 'react'
import { topics } from './questions'

const QuickQuestions = () => {
  const [topic, setTopic] = useState('JavaScript')

  return (
    <>
      <p>Say your answer out loud first, then open the question to compare.</p>
      <div role="group" aria-label="Topic" style={styles.topics}>
        {Object.keys(topics).map((name) => (
          <button key={name} type="button" aria-pressed={name === topic} style={name === topic ? styles.active : undefined} onClick={() => setTopic(name)}>
            {name}
          </button>
        ))}
      </div>
      {/* Every topic is on the page, so search engines can read them all */}
      {Object.entries(topics).map(([name, questions]) => (
        <div key={name} hidden={name !== topic}>
          {questions.map(([question, answer]) => (
            <details key={question} style={styles.question}>
              <summary style={styles.summary}>{question}</summary>
              <p style={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
      ))}
    </>
  )
}

const styles = {
  topics: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  active: { color: '#fff', background: '#0f766e', borderColor: '#0f766e' },
  question: { padding: '12px 0', borderBottom: '1px solid #ddd' },
  summary: { fontWeight: 600, cursor: 'pointer' },
  answer: { margin: '8px 0 0', maxWidth: 640 },
}

export default QuickQuestions
