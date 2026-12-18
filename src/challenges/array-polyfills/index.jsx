import TestCases from '../../components/TestCases'
import { filter, map, reduce } from './solution'

const add = (a, b) => a + b

const cases = [
  { name: 'map passes the value and index', run: () => map([5, 6], (n, i) => n * i), expected: [0, 6] },
  { name: 'filter keeps what passes', run: () => filter([1, 2, 3, 4], (n) => n % 2 === 0), expected: [2, 4] },
  { name: 'reduce with a starting value', run: () => reduce([1, 2, 3], add, 10), expected: 16 },
  { name: 'reduce without one starts at the first item', run: () => reduce([1, 2, 3], add), expected: 6 },
  {
    name: 'reduce of nothing is an error',
    run: () => {
      try {
        return reduce([], add)
      } catch (error) {
        return error.name
      }
    },
    expected: 'TypeError',
  },
  {
    name: 'Empty slots are skipped',
    run: () => {
      let calls = 0
      map(Array(3), () => calls++)
      return calls
    },
    expected: 0,
  },
]

const ArrayPolyfills = () => <TestCases cases={cases} />

export default ArrayPolyfills
