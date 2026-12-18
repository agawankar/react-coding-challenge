import TestCases from '../../components/TestCases'
import { debounce, throttle } from './solution'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const cases = [
  {
    name: 'debounce runs once, with the last value',
    run: async () => {
      const calls = []
      const save = debounce((value) => calls.push(value), 20)
      ;['r', 're', 'rea'].forEach(save)
      await wait(60)
      return calls
    },
    expected: ['rea'],
  },
  {
    name: 'debounce can be cancelled',
    run: async () => {
      const calls = []
      const save = debounce((value) => calls.push(value), 20)
      save('draft')
      save.cancel()
      await wait(60)
      return calls
    },
    expected: [],
  },
  {
    name: 'debounce keeps "this"',
    run: async () => {
      const user = { name: 'Zoya', log: debounce(function () { this.seen = this.name }, 5) }
      user.log()
      await wait(40)
      return user.seen
    },
    expected: 'Zoya',
  },
  {
    name: 'throttle runs the first call at once and the last one later',
    run: async () => {
      const calls = []
      const track = throttle((value) => calls.push(value), 20)
      ;[1, 2, 3].forEach((value) => track(value))
      const atOnce = [...calls]
      await wait(80)
      return { atOnce, later: calls }
    },
    expected: { atOnce: [1], later: [1, 3] },
  },
]

const DebounceAndThrottle = () => <TestCases cases={cases} />

export default DebounceAndThrottle
