import TestCases from '../../components/TestCases'
import { get } from './solution'

const user = { address: null, orders: [{ item: { name: 'Pen' }, discount: 0 }] }

const cases = [
  { name: 'Through objects and arrays', run: () => get(user, 'orders[0].item.name'), expected: 'Pen' },
  { name: 'A missing part gives the fallback', run: () => get(user, 'orders[5].item.name', 'None'), expected: 'None' },
  { name: 'Zero is a real value', run: () => get(user, 'orders[0].discount', 10), expected: 0 },
  { name: 'Null stays null', run: () => get(user, 'address', 'None'), expected: null },
  { name: 'Going past null is safe', run: () => get(user, 'address.city', 'Unknown'), expected: 'Unknown' },
]

const GetByPath = () => (
  <>
    <p>
      An API response is deeply nested and parts of it may be missing. Read a value from a path such as orders[0].item.name, with a fallback.
    </p>
    <TestCases cases={cases} />
  </>
)

export default GetByPath
