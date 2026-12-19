import TestCases from '../../components/TestCases'
import { walkTrail } from './solution'

const exits = [7, 14]
const forks = [[4, 9, 2], [10, 6, 12]]

const cases = [
  { name: 'Left: 1 to 4, 9, 10, 6, then out at 7', run: () => walkTrail(exits, forks, 'left'), expected: 7 },
  { name: 'Right goes round in a circle', run: () => walkTrail(exits, forks, 'right'), expected: -1 },
  {
    name: 'Each direction has its own exit',
    run: () => ['left', 'right'].map((direction) => walkTrail([6, 9], [[2, 5, 8]], direction)),
    expected: [6, 9],
  },
  { name: 'No forks', run: () => walkTrail([3], [], 'left'), expected: 3 },
  { name: 'Walking past the last exit', run: () => walkTrail([2], [[1, 5, 2]], 'left'), expected: -1 },
]

const TrailWalk = () => (
  <>
    <p>
      A trail has numbered markers. You start at 1 and go up by one, but a fork sends you to one of
      two other markers. You always turn the same way. Return the exit you reach, or -1 if you never
      get out.
    </p>
    <TestCases cases={cases} />
  </>
)

export default TrailWalk
