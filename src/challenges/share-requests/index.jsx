import TestCases from '../../components/TestCases'
import { shareRequests } from './solution'

const createApi = () => {
  const calls = []
  const load = shareRequests(async (id) => {
    calls.push(id)
    return `user ${id}`
  })
  return { calls, load }
}

const cases = [
  {
    name: 'Same key at the same time is one request',
    run: async () => {
      const { calls, load } = createApi()
      const users = await Promise.all([load(1), load(1), load(2)])
      return { users, calls }
    },
    expected: { users: ['user 1', 'user 1', 'user 2'], calls: [1, 2] },
  },
  {
    name: 'A later call asks again',
    run: async () => {
      const { calls, load } = createApi()
      await load(1)
      await load(1)
      return calls
    },
    expected: [1, 1],
  },
  {
    name: 'A failure is not remembered',
    run: async () => {
      let attempts = 0
      const load = shareRequests(async () => {
        attempts += 1
        if (attempts === 1) throw new Error('offline')
        return 'ok'
      })
      const first = await load(1).catch((error) => error.message)
      return [first, await load(1)]
    },
    expected: ['offline', 'ok'],
  },
]

const ShareRequests = () => (
  <>
    <p>
      Three components on a page ask for the same user at the same moment. Send one request and give all of them the result.
    </p>
    <TestCases cases={cases} />
  </>
)

export default ShareRequests
