import TestCases from '../../components/TestCases'
import { createBatcher } from './solution'

const createApi = () => {
  const calls = []
  const getUser = createBatcher(async (ids) => {
    calls.push(ids)
    return ids.map((id) => `user ${id}`)
  })
  return { calls, getUser }
}

const cases = [
  {
    name: 'Three lookups become one request',
    run: async () => {
      const { calls, getUser } = createApi()
      const users = await Promise.all([getUser(1), getUser(2), getUser(1)])
      return { users, calls }
    },
    expected: { users: ['user 1', 'user 2', 'user 1'], calls: [[1, 2]] },
  },
  {
    name: 'A later lookup starts a new batch',
    run: async () => {
      const { calls, getUser } = createApi()
      await getUser(1)
      await getUser(2)
      return calls
    },
    expected: [[1], [2]],
  },
  {
    name: 'Everyone waiting hears about a failure',
    run: async () => {
      const load = createBatcher(async () => {
        throw new Error('server down')
      })
      const results = await Promise.allSettled([load(1), load(2)])
      return results.map(({ reason }) => reason.message)
    },
    expected: ['server down', 'server down'],
  },
]

const BatchRequests = () => <TestCases cases={cases} />

export default BatchRequests
