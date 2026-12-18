import TestCases from '../../components/TestCases'
import { runPool } from './solution'

// Runs tasks and records how many were active at the same time
const measure = async (count, limit) => {
  let active = 0
  let mostActive = 0
  const tasks = Array.from({ length: count }, (_, index) => async () => {
    active += 1
    mostActive = Math.max(mostActive, active)
    await new Promise((resolve) => setTimeout(resolve, 5 + (index % 3) * 5))
    active -= 1
    return index
  })
  const results = await runPool(tasks, limit)
  return { mostActive, inOrder: results.every((result, index) => result === index), done: results.length }
}

const cases = [
  {
    name: '30 tasks never run more than 5 at a time',
    run: () => measure(30, 5),
    expected: { mostActive: 5, inOrder: true, done: 30 },
  },
  {
    name: 'A limit above the number of tasks is fine',
    run: () => measure(2, 10),
    expected: { mostActive: 2, inOrder: true, done: 2 },
  },
  { name: 'No tasks', run: () => runPool([], 3), expected: [] },
]

const PromisePool = () => <TestCases cases={cases} />

export default PromisePool
