import TestCases from '../../components/TestCases'
import { deepClone } from './solution'

const cases = [
  {
    name: 'Changing the copy leaves the original alone',
    run: () => {
      const original = { name: 'Cart', items: [{ id: 1 }] }
      const copy = deepClone(original)
      copy.items[0].id = 99
      return { original, copy }
    },
    expected: {
      original: { name: 'Cart', items: [{ id: 1 }] },
      copy: { name: 'Cart', items: [{ id: 99 }] },
    },
  },
  {
    name: 'Dates, maps and sets keep their type',
    run: () => {
      const copy = deepClone({ date: new Date(0), map: new Map([['a', 1]]), set: new Set([2]) })
      return [copy.date.getTime(), copy.map.get('a'), copy.set.has(2)]
    },
    expected: [0, 1, true],
  },
  {
    name: 'An object that contains itself',
    run: () => {
      const original = { name: 'loop' }
      original.self = original
      const copy = deepClone(original)
      return [copy.self === copy, copy !== original]
    },
    expected: [true, true],
  },
  { name: 'Simple values and null', run: () => [deepClone(5), deepClone(null)], expected: [5, null] },
]

const DeepClone = () => <TestCases cases={cases} />

export default DeepClone
