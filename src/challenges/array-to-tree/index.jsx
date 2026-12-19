import TestCases from '../../components/TestCases'
import { toTree } from './solution'

const cases = [
  {
    name: 'Replies go inside their parent',
    run: () => toTree([{ id: 1, parentId: null }, { id: 2, parentId: 1 }, { id: 3, parentId: 2 }]),
    expected: [
      { id: 1, parentId: null, children: [{ id: 2, parentId: 1, children: [{ id: 3, parentId: 2, children: [] }] }] },
    ],
  },
  {
    name: 'A reply listed before its parent',
    run: () => toTree([{ id: 2, parentId: 1 }, { id: 1, parentId: null }]),
    expected: [{ id: 1, parentId: null, children: [{ id: 2, parentId: 1, children: [] }] }],
  },
  {
    name: 'A reply to a deleted comment moves to the top',
    run: () => toTree([{ id: 5, parentId: 99 }]),
    expected: [{ id: 5, parentId: 99, children: [] }],
  },
  {
    name: 'The original list is not changed',
    run: () => {
      const list = [{ id: 1, parentId: null }]
      toTree(list)
      return list
    },
    expected: [{ id: 1, parentId: null }],
  },
]

const ArrayToTree = () => (
  <>
    <p>
      The database returns comments as a flat list with a parentId. Nest the replies so they can be shown as threads.
    </p>
    <TestCases cases={cases} />
  </>
)

export default ArrayToTree
