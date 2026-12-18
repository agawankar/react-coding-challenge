import { useEffect, useState } from 'react'

const lights = {
  red: { duration: 4000, next: 'green' },
  yellow: { duration: 1000, next: 'red' },
  green: { duration: 3000, next: 'yellow' },
}

const TrafficLight = () => {
  const [active, setActive] = useState('red')

  useEffect(() => {
    const { duration, next } = lights[active]
    const timer = setTimeout(() => setActive(next), duration)
    return () => clearTimeout(timer)
  }, [active])

  return (
    <div role="img" aria-label={`The light is ${active}`} style={styles.housing}>
      {Object.keys(lights).map((color) => (
        <div
          key={color}
          style={{ ...styles.light, backgroundColor: color === active ? color : '#555' }}
        />
      ))}
    </div>
  )
}

const styles = {
  housing: {
    display: 'grid',
    gap: 10,
    width: 100,
    margin: '0 auto',
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#222',
  },
  light: { height: 70, borderRadius: '50%' },
}

export default TrafficLight
