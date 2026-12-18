import { useState } from 'react'

const places = {
  India: ['Jaipur', 'Kochi', 'Pune'],
  Japan: ['Kyoto', 'Osaka', 'Sapporo'],
  Brazil: ['Manaus', 'Recife', 'Salvador'],
}

const DependentSelects = () => {
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')

  const handleCountryChange = (e) => {
    setCountry(e.target.value)
    // The old city does not belong to the new country
    setCity('')
  }

  return (
    <>
      <div style={styles.row}>
        <label style={styles.field}>
          Country
          <select value={country} onChange={handleCountryChange}>
            <option value="">Choose a country</option>
            {Object.keys(places).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label style={styles.field}>
          City
          <select value={city} disabled={!country} onChange={(e) => setCity(e.target.value)}>
            <option value="">Choose a city</option>
            {places[country]?.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      {city && <p>{`Delivering to ${city}, ${country}`}</p>}
    </>
  )
}

const styles = {
  row: { display: 'flex', flexWrap: 'wrap', gap: 16 },
  field: { display: 'grid', gap: 4 },
}

export default DependentSelects
