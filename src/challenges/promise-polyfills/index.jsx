import TestCases from '../../components/TestCases'
import { promiseAll, promiseAllSettled, promiseAny, promiseRace } from './solution'

const after = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms))
const failAfter = (ms, reason) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms))
const getMessage = (promise) => promise.then(() => 'did not fail', (error) => error.message)

const cases = [
  {
    name: 'all keeps the order, whichever finishes first',
    run: () => promiseAll([after(30, 'a'), after(5, 'b'), 'c']),
    expected: ['a', 'b', 'c'],
  },
  { name: 'all resolves for an empty list', run: () => promiseAll([]), expected: [] },
  {
    name: 'all fails on the first error',
    run: () => getMessage(promiseAll([after(30), failAfter(5, 'no network')])),
    expected: 'no network',
  },
  {
    name: 'allSettled reports successes and failures',
    run: async () =>
      (await promiseAllSettled([after(5, 1), failAfter(5, 'x')])).map(({ status }) => status),
    expected: ['fulfilled', 'rejected'],
  },
  {
    name: 'any ignores failures while one can succeed',
    run: () => promiseAny([failAfter(5, 'x'), after(20, 'ok')]),
    expected: 'ok',
  },
  {
    name: 'any fails when everything fails',
    run: () => getMessage(promiseAny([failAfter(5, 'x'), failAfter(5, 'y')])),
    expected: 'All promises were rejected',
  },
  {
    name: 'race takes the first to settle',
    run: () => promiseRace([after(40, 'slow'), after(5, 'fast')]),
    expected: 'fast',
  },
]

const PromisePolyfills = () => <TestCases cases={cases} />

export default PromisePolyfills
