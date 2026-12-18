import { useState } from 'react'
import { employees } from './data'

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'team', label: 'Team' },
  { key: 'city', label: 'City' },
  { key: 'joined', label: 'Joined' },
]

const DataTable = () => {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: 'name', ascending: true })

  const handleSort = (key) => {
    setSort((prev) => ({ key, ascending: prev.key === key ? !prev.ascending : true }))
  }

  const term = query.trim().toLowerCase()
  const rows = employees
    .filter((row) => columns.some(({ key }) => String(row[key]).toLowerCase().includes(term)))
    .sort((a, b) => {
      const order = String(a[sort.key]).localeCompare(String(b[sort.key]))
      return sort.ascending ? order : -order
    })

  const getArrow = (key) => {
    if (key !== sort.key) return ''
    return sort.ascending ? ' ▲' : ' ▼'
  }

  return (
    <>
      <input
        type="search"
        placeholder="Search employees"
        aria-label="Search employees"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map(({ key, label }) => (
              <th
                key={key}
                style={styles.cell}
                aria-sort={key === sort.key ? (sort.ascending ? 'ascending' : 'descending') : undefined}
              >
                <button type="button" style={styles.sort} onClick={() => handleSort(key)}>
                  {label}
                  {getArrow(key)}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map(({ key }) => (
                <td key={key} style={styles.cell}>{row[key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No employees match your search</p>}
    </>
  )
}

const styles = {
  table: { width: '100%', marginTop: 14, borderCollapse: 'collapse' },
  cell: { padding: 8, borderBottom: '1px solid #ddd', textAlign: 'left' },
  sort: { padding: 0, border: 0, background: 'none', fontWeight: 'bold' },
}

export default DataTable
