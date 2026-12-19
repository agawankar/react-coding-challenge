import HtmlQuestion from '../../components/HtmlQuestion'
import { runPage, settle } from '../../lib/runPage'
import { html } from './solution'

const start = async (doc) => {
  runPage(doc)
  await settle()
}

const change = (doc, id, value) => {
  const field = doc.getElementById(id)
  field.value = value
  field.dispatchEvent(new Event(id === 'search' ? 'input' : 'change'))
}

const read = (doc) => ({
  total: doc.getElementById('total').textContent,
  users: [...doc.querySelectorAll('h2')].map((heading) => heading.textContent),
})

const checks = [
  {
    name: 'One card for each user',
    run: async (doc) => {
      await start(doc)
      return read(doc)
    },
    expected: { total: 'Showing 5 of 5 tasks', users: ['User 4', 'User 7', 'User 9'] },
  },
  {
    name: 'Search and status work together',
    run: async (doc) => {
      await start(doc)
      change(doc, 'search', ' BOOK ')
      const searched = read(doc).total
      change(doc, 'status', 'done')
      change(doc, 'search', 'venue')
      return [searched, read(doc)]
    },
    expected: ['Showing 2 of 5 tasks', { total: 'Showing 1 of 5 tasks', users: ['User 4'] }],
  },
  {
    name: 'Nothing found',
    run: async (doc) => {
      await start(doc)
      change(doc, 'search', 'xyz')
      return read(doc)
    },
    expected: { total: 'Showing 0 of 5 tasks', users: [] },
  },
]

const TaskBoard = () => (
  <HtmlQuestion
    question="Load a list of tasks and show them in one card per user, with a total. Add a search box and a status filter that work together. Use plain JavaScript."
    html={html}
    height={420}
    checks={checks}
  />
)

export default TaskBoard
