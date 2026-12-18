import { useEffect, useState } from 'react'

const AnalogClock = () => {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const seconds = time.getSeconds()
  const minutes = time.getMinutes() + seconds / 60
  const hours = (time.getHours() % 12) + minutes / 60

  const hands = [
    { name: 'hour', angle: hours * 30, width: 6, height: 55, color: 'black' },
    { name: 'minute', angle: minutes * 6, width: 4, height: 80, color: 'black' },
    { name: 'second', angle: seconds * 6, width: 2, height: 90, color: 'crimson' },
  ]

  return (
    <>
      <div style={styles.face}>
        {Array.from({ length: 12 }, (_, i) => i + 1).map((number) => (
          <div key={number} style={{ ...styles.mark, transform: `rotate(${number * 30}deg)` }}>
            {/* Turned back so the number stays upright */}
            <span style={{ display: 'inline-block', transform: `rotate(${-number * 30}deg)` }}>
              {number}
            </span>
          </div>
        ))}
        {hands.map(({ name, angle, width, height, color }) => (
          <div
            key={name}
            style={{
              ...styles.hand,
              width,
              height,
              marginLeft: -width / 2,
              backgroundColor: color,
              transform: `rotate(${angle}deg)`,
            }}
          />
        ))}
      </div>
      <p style={styles.digital}>{time.toLocaleTimeString()}</p>
    </>
  )
}

const styles = {
  face: {
    position: 'relative',
    boxSizing: 'content-box',
    width: 220,
    height: 220,
    margin: '0 auto',
    border: '4px solid #333',
    borderRadius: '50%',
  },
  mark: { position: 'absolute', inset: 6, textAlign: 'center' },
  hand: { position: 'absolute', left: '50%', bottom: '50%', transformOrigin: 'bottom' },
  digital: { textAlign: 'center' },
}

export default AnalogClock
