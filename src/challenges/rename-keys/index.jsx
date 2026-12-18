import TestCases from '../../components/TestCases'
import { renameKey } from './solution'

const menu = { title: 'Menu', items: [{ title: 'Tea', price: 20 }, { title: 'Cake', price: 90 }] }

const cases = [
  {
    name: 'At every level, arrays included',
    run: () => renameKey(menu, 'title', 'label'),
    expected: { label: 'Menu', items: [{ label: 'Tea', price: 20 }, { label: 'Cake', price: 90 }] },
  },
  {
    name: 'Values that look like the key stay as they are',
    run: () => renameKey({ a: 'a', b: null }, 'a', 'z'),
    expected: { z: 'a', b: null },
  },
  { name: 'The original is not changed', run: () => menu.title, expected: 'Menu' },
]

const RenameKeys = () => <TestCases cases={cases} />

export default RenameKeys
