import TestCases from '../../components/TestCases'
import { flatten, flattenAll } from './solution'

const nested = [1, [2, [3, [4]]], 5]

const getDeepArray = () => {
  let array = ['bottom']
  for (let i = 0; i < 20000; i++) array = [array]
  return array
}

const cases = [
  { name: 'One level by default', run: () => flatten(nested), expected: [1, 2, [3, [4]], 5] },
  { name: 'Two levels', run: () => flatten(nested, 2), expected: [1, 2, 3, [4], 5] },
  { name: 'Every level', run: () => flatten(nested, Infinity), expected: [1, 2, 3, 4, 5] },
  { name: 'Every level without recursion', run: () => flattenAll(nested), expected: [1, 2, 3, 4, 5] },
  { name: '20,000 levels deep', run: () => flattenAll(getDeepArray()), expected: ['bottom'] },
]

const FlattenArray = () => <TestCases cases={cases} />

export default FlattenArray
