import TestCases from '../../components/TestCases'
import { diff } from './solution'

const cases = [
  {
    name: 'A nested change',
    run: () => diff({ name: 'Asha', address: { city: 'Pune' } }, { name: 'Asha', address: { city: 'Delhi' } }),
    expected: [{ path: 'address.city', type: 'changed', from: 'Pune', to: 'Delhi' }],
  },
  {
    name: 'Added and removed fields',
    run: () => diff({ phone: '123' }, { email: 'a@b.com' }),
    expected: [
      { path: 'phone', type: 'removed', from: '123' },
      { path: 'email', type: 'added', to: 'a@b.com' },
    ],
  },
  {
    name: 'An object replaced by null',
    run: () => diff({ plan: { name: 'Pro' } }, { plan: null }),
    expected: [{ path: 'plan', type: 'changed', from: { name: 'Pro' }, to: null }],
  },
  { name: 'Nothing changed', run: () => diff({ a: [1, 2] }, { a: [1, 2] }), expected: [] },
]

const ObjectDiff = () => (
  <>
    <p>
      An audit log records what changed when a profile is edited. List every difference between the old and new data.
    </p>
    <TestCases cases={cases} />
  </>
)

export default ObjectDiff
