'use client'

import { useMemo } from 'react'
import TestCases from './TestCases'

// Shows an HTML answer as a real page, then checks its markup.
// Each check gets the parsed document.
const HtmlQuestion = ({ question, html, height = 320, checks }) => {
  const cases = useMemo(
    () =>
      checks.map(({ name, run, expected }) => ({
        name,
        run: () => run(new DOMParser().parseFromString(html, 'text/html')),
        expected,
      })),
    [checks, html]
  )

  return (
    <>
      <p>{question}</p>
      <iframe
        title="Result"
        srcDoc={html}
        sandbox="allow-scripts allow-forms"
        style={{ ...styles.frame, height }}
      />
      <TestCases cases={cases} />
    </>
  )
}

const styles = {
  frame: { width: '100%', border: '1px solid #ddd', borderRadius: 6, background: '#fff' },
}

export default HtmlQuestion
