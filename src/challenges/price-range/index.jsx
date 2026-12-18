import { useState } from 'react'

const LIMIT = 10000
const STEP = 500

const hotels = [
  { name: 'Palm Court', price: 2500 },
  { name: 'Station Lodge', price: 1200 },
  { name: 'The Lighthouse', price: 7800 },
  { name: 'Garden House', price: 4600 },
]

const PriceRange = () => {
  const [min, setMin] = useState(1000)
  const [max, setMax] = useState(8000)

  // Each slider stops one step short of the other
  const sliders = [
    { label: 'Lowest', value: min, onChange: (value) => setMin(Math.min(value, max - STEP)) },
    { label: 'Highest', value: max, onChange: (value) => setMax(Math.max(value, min + STEP)) },
  ]

  const matches = hotels.filter(({ price }) => price >= min && price <= max)

  return (
    <div style={styles.container}>
      <div style={styles.track}>
        <div
          style={{
            ...styles.range,
            left: `${(min / LIMIT) * 100}%`,
            right: `${100 - (max / LIMIT) * 100}%`,
          }}
        />
      </div>
      {sliders.map(({ label, value, onChange }) => (
        <label key={label} style={styles.slider}>
          {`${label} price: ₹${value}`}
          <input
            type="range"
            min="0"
            max={LIMIT}
            step={STEP}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
          />
        </label>
      ))}
      {matches.map(({ name, price }) => (
        <div key={name}>{`${name}, ₹${price} a night`}</div>
      ))}
      {matches.length === 0 && <p>No hotels in this range</p>}
    </div>
  )
}

const styles = {
  container: { maxWidth: 400 },
  track: { position: 'relative', height: 6, marginBottom: 16, backgroundColor: '#ddd' },
  range: { position: 'absolute', top: 0, bottom: 0, backgroundColor: 'teal' },
  slider: { display: 'grid', marginBottom: 14 },
}

export default PriceRange
