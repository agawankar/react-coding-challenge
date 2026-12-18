import { useState } from 'react'

const ROWS = ['A', 'B', 'C', 'D', 'E']
const SEATS_PER_ROW = 8
const PRICE = 250
const MAX_SEATS = 6

const SeatBooking = () => {
  const [booked, setBooked] = useState(['A3', 'A4', 'C5', 'D1', 'D2'])
  const [selected, setSelected] = useState([])

  const handleToggle = (seat) => {
    if (selected.includes(seat)) setSelected(selected.filter((item) => item !== seat))
    else if (selected.length < MAX_SEATS) setSelected([...selected, seat])
  }

  const handleBook = () => {
    setBooked([...booked, ...selected])
    setSelected([])
  }

  const getColor = (seat) => {
    if (booked.includes(seat)) return 'darkgrey'
    return selected.includes(seat) ? 'mediumseagreen' : 'white'
  }

  return (
    <div style={styles.container}>
      <div style={styles.screen}>Screen</div>
      <div style={styles.grid}>
        {ROWS.flatMap((row) =>
          Array.from({ length: SEATS_PER_ROW }, (_, i) => `${row}${i + 1}`).map((seat) => (
            <button
              key={seat}
              type="button"
              style={{ ...styles.seat, backgroundColor: getColor(seat) }}
              aria-pressed={selected.includes(seat)}
              disabled={booked.includes(seat)}
              onClick={() => handleToggle(seat)}
            >
              {seat}
            </button>
          ))
        )}
      </div>
      <p>
        {selected.length > 0
          ? `${selected.join(', ')}: ₹${selected.length * PRICE}`
          : `Choose up to ${MAX_SEATS} seats at ₹${PRICE} each`}
      </p>
      <button type="button" disabled={selected.length === 0} onClick={handleBook}>Book seats</button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 440, margin: '0 auto', textAlign: 'center' },
  screen: { marginBottom: 20, backgroundColor: '#ddd' },
  grid: { display: 'grid', gridTemplateColumns: `repeat(${SEATS_PER_ROW}, 1fr)`, gap: 6 },
  seat: { padding: '8px 0' },
}

export default SeatBooking
