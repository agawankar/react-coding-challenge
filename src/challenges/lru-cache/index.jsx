import TestCases from '../../components/TestCases'
import { LruCache } from './solution'

const fill = (capacity, ...keys) => {
  const cache = new LruCache(capacity)
  keys.forEach((key) => cache.set(key, key.toUpperCase()))
  return cache
}

const cases = [
  { name: 'The oldest key leaves when it is full', run: () => fill(2, 'a', 'b', 'c').keys(), expected: ['b', 'c'] },
  {
    name: 'Reading a key keeps it',
    run: () => {
      const cache = fill(2, 'a', 'b')
      cache.get('a')
      cache.set('c', 'C')
      return cache.keys()
    },
    expected: ['a', 'c'],
  },
  {
    name: 'Writing a key again updates it without removing another',
    run: () => {
      const cache = fill(2, 'a', 'b')
      cache.set('a', 'new')
      return [cache.keys(), cache.get('a')]
    },
    expected: [['b', 'a'], 'new'],
  },
  { name: 'A missing key', run: () => fill(1, 'a').get('z'), expected: undefined },
]

const LruCacheChallenge = () => <TestCases cases={cases} />

export default LruCacheChallenge
