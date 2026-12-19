import HtmlQuestion from '../../components/HtmlQuestion'
import { html } from './solution'

const checks = [
  { name: 'The table has a name', run: (doc) => doc.querySelector('caption').textContent, expected: 'Units sold in 2026' },
  {
    name: 'Every heading says what it describes',
    run: (doc) => doc.querySelectorAll('th:not([scope])').length,
    expected: 0,
  },
  {
    name: 'Every row starts with a heading',
    run: (doc) => [...doc.querySelectorAll('tbody tr, tfoot tr')].every((row) => row.cells[0].scope === 'row'),
    expected: true,
  },
  {
    name: 'The totals add up',
    run: (doc) => {
      const sum = (column) =>
        [...doc.querySelectorAll('tbody tr')].reduce((total, row) => total + Number(row.cells[column].textContent), 0)
      const totals = doc.querySelector('tfoot tr').cells
      return [1, 2].map((column) => sum(column) === Number(totals[column].textContent))
    },
    expected: [true, true],
  },
]

const HtmlDataTable = () => (
  <HtmlQuestion
    question="Show quarterly sales in a table. A screen reader should read out the right row and column heading for every number."
    html={html}
    height={260}
    checks={checks}
  />
)

export default HtmlDataTable
