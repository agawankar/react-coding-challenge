import TestCases from '../../components/TestCases'
import { mergeIntervals } from './solution'

const cases = [
  { name: 'Overlapping meetings', run: () => mergeIntervals([[9, 11], [10, 12], [14, 15]]), expected: [[9, 12], [14, 15]] },
  { name: 'In any order', run: () => mergeIntervals([[14, 15], [10, 12], [9, 11]]), expected: [[9, 12], [14, 15]] },
  { name: 'A short meeting inside a long one', run: () => mergeIntervals([[9, 17], [10, 11]]), expected: [[9, 17]] },
  { name: 'Back to back', run: () => mergeIntervals([[9, 10], [10, 11]]), expected: [[9, 11]] },
  { name: 'No meetings', run: () => mergeIntervals([]), expected: [] },
]

const MergeIntervals = () => (
  <>
    <p>
      A calendar shows when someone is busy. Join meetings that overlap into single blocks of [start, end].
    </p>
    <TestCases cases={cases} />
  </>
)

export default MergeIntervals
