import { useState } from 'react'

const visits = [
  { day: 'Mon', web: 320, app: 210 },
  { day: 'Tue', web: 410, app: 260 },
  { day: 'Wed', web: 380, app: 340 },
  { day: 'Thu', web: 450, app: 390 },
  { day: 'Fri', web: 520, app: 480 },
  { day: 'Sat', web: 260, app: 610 },
  { day: 'Sun', web: 230, app: 570 },
]

const BarChart = () => {
  const [source, setSource] = useState('web')
  const highest = Math.max(...visits.map((visit) => visit[source]))

  return (
    <>
      <label>
        Visits from{' '}
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="web">Website</option>
          <option value="app">App</option>
        </select>
      </label>
      <div style={styles.chart}>
        {visits.map(({ day, [source]: count }) => (
          <div key={day} style={styles.column}>
            <span>{count}</span>
            <div style={{ ...styles.bar, height: `${(count / highest) * 200}px` }} />
            <span>{day}</span>
          </div>
        ))}
      </div>
    </>
  )
}

const styles = {
  chart: { display: 'flex', alignItems: 'end', gap: 10, height: 260, maxWidth: 520, marginTop: 16 },
  column: { flex: 1, fontSize: 14, textAlign: 'center' },
  bar: { backgroundColor: 'teal', transition: 'height 200ms' },
}

export default BarChart
