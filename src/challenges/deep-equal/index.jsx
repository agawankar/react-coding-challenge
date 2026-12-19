import TestCases from '../../components/TestCases'
import { isEqual } from './solution'

const cases = [
  {
    name: 'Same contents, different key order',
    run: () => isEqual({ theme: 'dark', size: { w: 10 } }, { size: { w: 10 }, theme: 'dark' }),
    expected: true,
  },
  { name: 'A nested change', run: () => isEqual({ size: { w: 10 } }, { size: { w: 12 } }), expected: false },
  { name: 'A missing key is not undefined', run: () => isEqual({ a: undefined }, { b: undefined }), expected: false },
  { name: 'An array is not an object', run: () => isEqual([], {}), expected: false },
  { name: 'Dates', run: () => isEqual(new Date(0), new Date(1)), expected: false },
  { name: 'NaN equals NaN', run: () => isEqual([NaN], [NaN]), expected: true },
]

const DeepEqual = () => (
  <>
    <p>
      A settings form should only enable Save when something has changed. Compare two values by their contents.
    </p>
    <TestCases cases={cases} />
  </>
)

export default DeepEqual
