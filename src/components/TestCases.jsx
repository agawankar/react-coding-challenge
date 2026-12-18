'use client'

import { useEffect, useState } from 'react'

const format = (value) => JSON.stringify(value) ?? String(value)

const runCase = async ({ name, run, expected }) => {
  try {
    const actual = format(await run())
    return { name, actual, expected: format(expected), passed: actual === format(expected) }
  } catch (error) {
    return { name, actual: `Error: ${error.message}`, expected: format(expected), passed: false }
  }
}

// Runs each case of a JavaScript challenge and compares what it returns
const TestCases = ({ cases }) => {
  const [results, setResults] = useState(null)

  useEffect(() => {
    let ignore = false
    Promise.all(cases.map(runCase)).then((done) => !ignore && setResults(done))
    return () => {
      ignore = true
    }
  }, [cases])

  if (!results) return <p>Running checks…</p>

  const passed = results.filter((result) => result.passed).length

  return (
    <>
      <p role="status">{`${passed} of ${results.length} checks passed. Open Code to read the solution.`}</p>
      {results.map(({ name, actual, expected, passed }) => (
        <div key={name} style={styles.result}>
          <strong>{`${passed ? '✅' : '❌'} ${name}`}</strong>
          <code style={styles.value}>{actual}</code>
          {!passed && <code style={styles.value}>Expected {expected}</code>}
        </div>
      ))}
    </>
  )
}

const styles = {
  result: { padding: '10px 0', borderBottom: '1px solid #ddd' },
  value: { display: 'block', marginTop: 4, color: '#444', overflowWrap: 'anywhere' },
}

export default TestCases
