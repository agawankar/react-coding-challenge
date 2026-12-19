import TestCases from '../../components/TestCases'
import { isBalanced } from './solution'

const cases = [
  { name: 'Closed in order', run: () => isBalanced('run({ list: [1, 2] })'), expected: true },
  { name: 'Closed in the wrong order', run: () => isBalanced('([)]'), expected: false },
  { name: 'Never closed', run: () => isBalanced('((a)'), expected: false },
  { name: 'Closed before it was opened', run: () => isBalanced(')('), expected: false },
  { name: 'No brackets', run: () => isBalanced(''), expected: true },
]

const ValidBrackets = () => (
  <>
    <p>
      A code editor warns about missing brackets. Check that every bracket in a line is closed, and in the right order.
    </p>
    <TestCases cases={cases} />
  </>
)

export default ValidBrackets
