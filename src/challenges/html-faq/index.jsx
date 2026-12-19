import HtmlQuestion from '../../components/HtmlQuestion'
import { html } from './solution'

const checks = [
  { name: 'No JavaScript', run: (doc) => doc.querySelectorAll('script').length, expected: 0 },
  {
    name: 'Every answer has a question to click',
    run: (doc) => [...doc.querySelectorAll('details')].every((item) => item.firstElementChild.localName === 'summary'),
    expected: true,
  },
  {
    name: 'All in one group, so one is open at a time',
    run: (doc) => [...new Set([...doc.querySelectorAll('details')].map((item) => item.getAttribute('name')))],
    expected: ['faq'],
  },
  { name: 'All start closed', run: (doc) => doc.querySelectorAll('details[open]').length, expected: 0 },
]

const HtmlFaq = () => (
  <HtmlQuestion
    question="Build a list of questions that open and close, with only one open at a time. Do not use any JavaScript."
    html={html}
    height={300}
    checks={checks}
  />
)

export default HtmlFaq
