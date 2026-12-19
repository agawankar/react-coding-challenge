import TestCases from '../../components/TestCases'
import { getLongestUnique } from './solution'

const cases = [
  { name: 'In the middle', run: () => getLongestUnique('aabcdba'), expected: 'abcd' },
  { name: 'All the same', run: () => getLongestUnique('zzz'), expected: 'z' },
  { name: 'A repeat from before the window is ignored', run: () => getLongestUnique('abba'), expected: 'ab' },
  { name: 'All different', run: () => getLongestUnique('react'), expected: 'react' },
  { name: 'Empty text', run: () => getLongestUnique(''), expected: '' },
]

const LongestUniqueText = () => (
  <>
    <p>
      Find the longest part of a text in which no character repeats. Read the text only once.
    </p>
    <TestCases cases={cases} />
  </>
)

export default LongestUniqueText
