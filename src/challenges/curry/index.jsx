import TestCases from '../../components/TestCases'
import { curry, sum } from './solution'

const volume = curry((a, b, c) => a * b * c)

const cases = [
  { name: 'One argument at a time', run: () => volume(2)(3)(4), expected: 24 },
  { name: 'Any grouping', run: () => [volume(2, 3)(4), volume(2)(3, 4), volume(2, 3, 4)], expected: [24, 24, 24] },
  {
    name: 'A partial call can be reused',
    run: () => {
      const double = volume(2)(1)
      return [double(5), double(10)]
    },
    expected: [10, 20],
  },
  { name: 'Endless sum', run: () => sum(1)(2)(3)(4)(), expected: 10 },
]

const Curry = () => <TestCases cases={cases} />

export default Curry
