import { useState } from 'react'

const Picture = ({ night }) => (
  <svg viewBox="0 0 600 340" style={styles.picture} aria-hidden="true">
    <rect width="600" height="340" fill={night ? '#1c2541' : '#9fd3ee'} />
    <circle cx="460" cy="80" r="36" fill={night ? '#f1f1e6' : '#ffd54f'} />
    <path d="M0 340V230L130 120 260 240 390 150 600 260V340Z" fill={night ? '#0b132b' : '#4b7f52'} />
    <rect x="240" y="220" width="100" height="90" fill={night ? '#3a506b' : '#f3e3c3'} />
    <rect x="275" y="245" width="30" height="30" fill={night ? '#ffd54f' : '#8fb8c9'} />
  </svg>
)

const ImageCompare = () => {
  const [position, setPosition] = useState(50)

  return (
    <div style={styles.container}>
      <div style={styles.frame}>
        <Picture />
        <div style={{ ...styles.top, clipPath: `inset(0 0 0 ${position}%)` }}>
          <Picture night />
        </div>
        <div style={{ ...styles.line, left: `${position}%` }} />
      </div>
      <input
        type="range"
        aria-label="Compare day and night"
        style={styles.slider}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
      />
    </div>
  )
}

const styles = {
  container: { maxWidth: 560, margin: '0 auto' },
  frame: { position: 'relative' },
  picture: { display: 'block', width: '100%' },
  top: { position: 'absolute', inset: 0 },
  line: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: 'white' },
  slider: { width: '100%', margin: '14px 0 0' },
}

export default ImageCompare
