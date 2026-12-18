import { useState } from 'react'

const channels = ['red', 'green', 'blue']

const toHex = (color) =>
  `#${channels.map((name) => color[name].toString(16).padStart(2, '0')).join('')}`

// Weights follow how bright each channel looks to the eye
const isLight = ({ red, green, blue }) => red * 0.299 + green * 0.587 + blue * 0.114 > 150

const ColorMixer = () => {
  const [color, setColor] = useState({ red: 32, green: 128, blue: 120 })
  const hex = toHex(color)

  return (
    <div style={styles.container}>
      <div
        style={{ ...styles.swatch, backgroundColor: hex, color: isLight(color) ? 'black' : 'white' }}
      >
        {hex}
      </div>
      {channels.map((name) => (
        <label key={name} style={styles.slider}>
          {`${name}: ${color[name]}`}
          <input
            type="range"
            min="0"
            max="255"
            value={color[name]}
            onChange={(e) => setColor({ ...color, [name]: Number(e.target.value) })}
          />
        </label>
      ))}
    </div>
  )
}

const styles = {
  container: { maxWidth: 360 },
  swatch: { display: 'grid', placeItems: 'center', height: 120, marginBottom: 16, fontSize: 24 },
  slider: { display: 'grid', marginBottom: 10 },
}

export default ColorMixer
