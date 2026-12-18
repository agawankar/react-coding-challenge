import TestCases from '../../components/TestCases'
import { retry } from './solution'

// Fails until the given attempt
const succeedsOn = (target) => async (attempt) => {
  if (attempt < target) throw new Error(`attempt ${attempt} failed`)
  return `worked on attempt ${attempt}`
}

const cases = [
  {
    name: 'Returns at once when nothing fails',
    run: () => retry(succeedsOn(1)),
    expected: 'worked on attempt 1',
  },
  {
    name: 'Tries again after a failure',
    run: () => retry(succeedsOn(3), { attempts: 3, delay: 5 }),
    expected: 'worked on attempt 3',
  },
  {
    name: 'Gives up with the last error',
    run: () => retry(succeedsOn(9), { attempts: 2, delay: 5 }).catch((error) => error.message),
    expected: 'attempt 2 failed',
  },
]

const RetryPromise = () => <TestCases cases={cases} />

export default RetryPromise
