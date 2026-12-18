import TestCases from '../../components/TestCases'
import { memoize } from './solution'

// Calls a memoized function with each list of arguments and counts real runs
const countRuns = (calls, fn = (...args) => args.length) => {
  let runs = 0
  const memoized = memoize((...args) => {
    runs += 1
    return fn(...args)
  })
  calls.forEach((args) => memoized(...args))
  return runs
}

const user = { id: 1 }

const cases = [
  { name: 'The same arguments run once', run: () => countRuns([[1, 2], [1, 2], [1, 2]]), expected: 1 },
  { name: 'The order of arguments matters', run: () => countRuns([[1, 2], [2, 1]]), expected: 2 },
  { name: '1 and "1" are different', run: () => countRuns([[1], ['1']]), expected: 2 },
  { name: 'Objects are compared by identity', run: () => countRuns([[user], [user], [{ id: 1 }]]), expected: 2 },
  { name: 'undefined is remembered too', run: () => countRuns([[1], [1]], () => undefined), expected: 1 },
]

const Memoize = () => <TestCases cases={cases} />

export default Memoize
