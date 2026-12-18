import { useState } from 'react'

const scales = {
  celsius: { label: 'Celsius', toCelsius: (v) => v, fromCelsius: (v) => v },
  fahrenheit: {
    label: 'Fahrenheit',
    toCelsius: (v) => ((v - 32) * 5) / 9,
    fromCelsius: (v) => (v * 9) / 5 + 32,
  },
  kelvin: { label: 'Kelvin', toCelsius: (v) => v - 273.15, fromCelsius: (v) => v + 273.15 },
}

const TemperatureConverter = () => {
  // Keep only what was typed. The other fields are worked out from it.
  const [entry, setEntry] = useState({ scale: 'celsius', value: '25' })

  const getValue = (name) => {
    if (name === entry.scale || entry.value === '') return entry.value
    const celsius = scales[entry.scale].toCelsius(Number(entry.value))
    return String(Number(scales[name].fromCelsius(celsius).toFixed(2)))
  }

  return (
    <div style={styles.fields}>
      {Object.entries(scales).map(([name, { label }]) => (
        <label key={name} style={styles.field}>
          {label}
          <input
            type="number"
            step="any"
            value={getValue(name)}
            onChange={(e) => setEntry({ scale: name, value: e.target.value })}
          />
        </label>
      ))}
    </div>
  )
}

const styles = {
  fields: { display: 'flex', flexWrap: 'wrap', gap: 16 },
  field: { display: 'grid', gap: 4 },
}

export default TemperatureConverter
