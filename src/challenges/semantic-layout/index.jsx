import HtmlQuestion from '../../components/HtmlQuestion'
import { html } from './solution'

const checks = [
  {
    name: 'Has every main part of a page',
    run: (doc) => ['header', 'nav', 'main', 'article', 'footer'].filter((tag) => !doc.querySelector(tag)),
    expected: [],
  },
  { name: 'One main element', run: (doc) => doc.querySelectorAll('main').length, expected: 1 },
  {
    name: 'Headings go down one level at a time',
    run: (doc) => [...doc.querySelectorAll('h1, h2, h3')].map(({ localName }) => localName),
    expected: ['h1', 'h2', 'h2'],
  },
  { name: 'The page has a language', run: (doc) => doc.documentElement.lang, expected: 'en' },
  { name: 'No div is needed', run: (doc) => doc.querySelectorAll('div').length, expected: 0 },
]

const SemanticLayout = () => (
  <HtmlQuestion
    question="A blog page is built only from divs. Rebuild it with elements that tell browsers, search engines and screen readers what each part is."
    html={html}
    height={460}
    checks={checks}
  />
)

export default SemanticLayout
