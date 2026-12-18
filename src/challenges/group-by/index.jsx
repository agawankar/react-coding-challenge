import TestCases from '../../components/TestCases'
import { groupBy } from './solution'

const cases = [
  {
    name: 'By property name',
    run: () => groupBy([{ city: 'Pune', id: 1 }, { city: 'Agra', id: 2 }, { city: 'Pune', id: 3 }], 'city'),
    expected: {
      Pune: [{ city: 'Pune', id: 1 }, { city: 'Pune', id: 3 }],
      Agra: [{ city: 'Agra', id: 2 }],
    },
  },
  {
    name: 'By function',
    run: () => groupBy([5, 12, 8, 30], (n) => (n < 10 ? 'small' : 'large')),
    expected: { small: [5, 8], large: [12, 30] },
  },
  {
    name: 'A key that objects already have',
    run: () => groupBy(['toString'], (word) => word),
    expected: { toString: ['toString'] },
  },
  { name: 'No items', run: () => groupBy([], 'id'), expected: {} },
]

const GroupBy = () => <TestCases cases={cases} />

export default GroupBy
