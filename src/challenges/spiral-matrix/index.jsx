import TestCases from '../../components/TestCases'
import { spiral } from './solution'

const cases = [
  {
    name: '3 by 3',
    run: () => spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
    expected: [1, 2, 3, 6, 9, 8, 7, 4, 5],
  },
  {
    name: 'Wider than it is tall',
    run: () => spiral([[1, 2, 3, 4], [5, 6, 7, 8]]),
    expected: [1, 2, 3, 4, 8, 7, 6, 5],
  },
  { name: 'One row', run: () => spiral([[1, 2, 3]]), expected: [1, 2, 3] },
  { name: 'One column', run: () => spiral([[1], [2], [3]]), expected: [1, 2, 3] },
  { name: 'Empty', run: () => spiral([]), expected: [] },
]

const SpiralMatrix = () => <TestCases cases={cases} />

export default SpiralMatrix
