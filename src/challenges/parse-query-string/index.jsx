import TestCases from '../../components/TestCases'
import { parseQuery } from './solution'

const cases = [
  { name: 'Simple values', run: () => parseQuery('?sort=price&page=2'), expected: { sort: 'price', page: '2' } },
  {
    name: 'A repeated key becomes a list',
    run: () => parseQuery('?size=S&size=M&size=L'),
    expected: { size: ['S', 'M', 'L'] },
  },
  {
    name: 'Encoded text and plus signs',
    run: () => parseQuery('?q=red+shoes&brand=H%26M'),
    expected: { q: 'red shoes', brand: 'H&M' },
  },
  { name: 'An equals sign in the value', run: () => parseQuery('?token=ab=='), expected: { token: 'ab==' } },
  { name: 'A key without a value', run: () => parseQuery('?sale'), expected: { sale: '' } },
  { name: 'Nothing to read', run: () => parseQuery('?'), expected: {} },
]

const ParseQueryString = () => (
  <>
    <p>
      A shop keeps its filters in the URL. Read them into an object without using URLSearchParams.
    </p>
    <TestCases cases={cases} />
  </>
)

export default ParseQueryString
