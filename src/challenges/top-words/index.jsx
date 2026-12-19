import TestCases from '../../components/TestCases'
import { getTopWords } from './solution'

const cases = [
  {
    name: 'Case and punctuation do not matter',
    run: () => getTopWords('Good food. Good, GOOD service! Slow service', 2),
    expected: [['good', 3], ['service', 2]],
  },
  { name: 'A tie is sorted by name', run: () => getTopWords('pen cup bag', 2), expected: [['bag', 1], ['cup', 1]] },
  { name: 'Apostrophes stay', run: () => getTopWords("don't, don't", 1), expected: [["don't", 2]] },
  { name: 'Other languages', run: () => getTopWords('café CAFÉ', 1), expected: [['café', 2]] },
  { name: 'Nothing to count', run: () => getTopWords(' ... ', 3), expected: [] },
]

const TopWords = () => (
  <>
    <p>
      A page of customer reviews needs a word cloud. Return the most used words with their counts, ignoring case and punctuation.
    </p>
    <TestCases cases={cases} />
  </>
)

export default TopWords
