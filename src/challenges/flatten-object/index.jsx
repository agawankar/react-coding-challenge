import TestCases from '../../components/TestCases'
import { flattenObject } from './solution'

const cases = [
  {
    name: 'Nested objects',
    run: () => flattenObject({ name: 'Asha', address: { city: 'Pune', geo: { lat: 18.5 } } }),
    expected: { name: 'Asha', 'address.city': 'Pune', 'address.geo.lat': 18.5 },
  },
  { name: 'Arrays use the index', run: () => flattenObject({ tags: ['a', 'b'] }), expected: { 'tags.0': 'a', 'tags.1': 'b' } },
  { name: 'Null is a value', run: () => flattenObject({ a: { b: null } }), expected: { 'a.b': null } },
  { name: 'Empty objects are not lost', run: () => flattenObject({ a: {}, b: [] }), expected: { a: {}, b: [] } },
]

const FlattenObject = () => (
  <>
    <p>
      A CSV export needs one column per value. Turn nested data into a flat object with keys such as address.city.
    </p>
    <TestCases cases={cases} />
  </>
)

export default FlattenObject
