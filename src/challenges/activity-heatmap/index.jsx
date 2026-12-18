import { useState } from 'react'

const WEEKS = 20
const colors = ['#ebedf0', '#b7e4d8', '#6cc3ae', '#2f9c86', '#0b5f52']
const firstDay = new Date(2026, 0, 4)

// Made-up numbers that follow a pattern, with quiet weekends
const days = Array.from({ length: WEEKS * 7 }, (_, index) => {
  const isWeekend = index % 7 === 0 || index % 7 === 6
  const date = new Date(firstDay)
  date.setDate(date.getDate() + index)
  return { date, count: isWeekend ? index % 2 : (index * 7) % 13 }
})

const getLevel = (count) => Math.min(Math.ceil(count / 3), colors.length - 1)

const formatDay = ({ date, count }) =>
  `${count} commits on ${date.toLocaleDateString('en', { day: 'numeric', month: 'long' })}`

const ActivityHeatmap = () => {
  const [active, setActive] = useState(null)

  return (
    <>
      <div style={styles.grid} onMouseLeave={() => setActive(null)}>
        {days.map((day) => (
          <div
            key={day.date.getTime()}
            role="img"
            aria-label={formatDay(day)}
            style={{ ...styles.day, backgroundColor: colors[getLevel(day.count)] }}
            onMouseEnter={() => setActive(day)}
          />
        ))}
      </div>
      <p>{active ? formatDay(active) : 'Point at a day to see its commits'}</p>
      <div style={styles.legend}>
        Less
        {colors.map((color) => (
          <div key={color} style={{ ...styles.day, backgroundColor: color }} />
        ))}
        More
      </div>
    </>
  )
}

const styles = {
  // Fills each column from top to bottom, one column per week
  grid: {
    display: 'grid',
    gridTemplateRows: 'repeat(7, 18px)',
    gridAutoFlow: 'column',
    gridAutoColumns: 18,
    gap: 4,
    overflowX: 'auto',
  },
  day: { width: 18, height: 18, borderRadius: 3 },
  legend: { display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 },
}

export default ActivityHeatmap
