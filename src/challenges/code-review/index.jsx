import TestCases from '../../components/TestCases'
import { createReview, toSafeUrl } from './solution'

const before = `localStorage.setItem('token', user.token)

fetch('/api/reviews')
  .then((response) => response.json())
  .then((reviews) => {
    for (const review of reviews) {
      list.innerHTML +=
        '<li><a href="' + review.website + '">' + review.name + '</a>: ' +
        review.text + '</li>'
    }
  })`

const issues = [
  ['Script injection (XSS)', 'innerHTML runs code hidden in a review. Use textContent.'],
  ['Unsafe links', 'A website of javascript:... runs when clicked. Allow only http and https.'],
  ['Token in localStorage', 'Any injected script can read it. Have the server set an HttpOnly cookie, and protect that against CSRF.'],
  ['Failed requests look fine', 'fetch does not fail on a 500. Check response.ok.'],
  ['Errors are not handled', 'Without a catch the user sees an empty list. Show a message.'],
  ['Slow with many reviews', 'innerHTML += rebuilds the whole list on every turn. Build it once, then add it.'],
]

const cases = [
  {
    name: 'HTML in a review is shown as text',
    run: () => {
      const item = createReview({ name: 'Ravi', website: '', text: '<img src=x onerror=alert(1)>' })
      return { images: item.querySelectorAll('img').length, text: item.textContent }
    },
    expected: { images: 0, text: 'Ravi: <img src=x onerror=alert(1)>' },
  },
  {
    name: 'A normal link works',
    run: () => createReview({ name: 'Ravi', website: 'https://example.com/ravi', text: 'Good' }).querySelector('a').href,
    expected: 'https://example.com/ravi',
  },
  {
    name: 'Links that run code are blocked',
    run: () => ['javascript:alert(1)', ' JavaScript:alert(1)', 'data:text/html,hi', 'not a link'].map(toSafeUrl),
    expected: [null, null, null, null],
  },
]

const CodeReview = () => (
  <>
    <p>This code shows reviews written by customers. Find everything that is wrong with it, then fix it.</p>
    <pre style={styles.code}>{before}</pre>
    <details style={styles.issues}>
      <summary>Show the {issues.length} issues</summary>
      <ol>
        {issues.map(([name, fix]) => (
          <li key={name} style={styles.issue}>
            <strong>{name}.</strong> {fix}
          </li>
        ))}
      </ol>
    </details>
    <TestCases cases={cases} />
  </>
)

const styles = {
  code: { padding: 14, overflowX: 'auto', fontSize: 13, background: '#f1f4f3', borderRadius: 6 },
  issues: { margin: '16px 0' },
  issue: { marginBottom: 6 },
}

export default CodeReview
