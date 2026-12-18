import { useRef, useState } from 'react'

const colors = ['black', 'crimson', 'royalblue', 'seagreen']
const WIDTH = 600
const HEIGHT = 340

const DrawingPad = () => {
  const [color, setColor] = useState('black')
  const [lineWidth, setLineWidth] = useState(4)
  const canvasRef = useRef(null)

  // The canvas may be shown smaller than it is, so scale the pointer position
  const getPoint = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    return [((e.clientX - left) / width) * WIDTH, ((e.clientY - top) / height) * HEIGHT]
  }

  const drawTo = (e) => {
    const context = e.currentTarget.getContext('2d')
    context.lineTo(...getPoint(e))
    context.stroke()
  }

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const context = e.currentTarget.getContext('2d')
    Object.assign(context, { strokeStyle: color, lineWidth, lineCap: 'round', lineJoin: 'round' })
    context.beginPath()
    context.moveTo(...getPoint(e))
    // A click without moving still leaves a dot
    drawTo(e)
  }

  const handlePointerMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) drawTo(e)
  }

  const handleClear = () => {
    canvasRef.current.getContext('2d').clearRect(0, 0, WIDTH, HEIGHT)
  }

  return (
    <>
      <div style={styles.tools}>
        {colors.map((name) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={name === color}
            style={{
              ...styles.color,
              backgroundColor: name,
              outline: name === color ? '3px solid orange' : 'none',
            }}
            onClick={() => setColor(name)}
          />
        ))}
        <label>
          Width{' '}
          <input
            type="range"
            min="1"
            max="20"
            value={lineWidth}
            onChange={(e) => setLineWidth(Number(e.target.value))}
          />
        </label>
        <button type="button" onClick={handleClear}>Clear</button>
      </div>
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        aria-label="Drawing area"
        style={styles.canvas}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
      />
    </>
  )
}

const styles = {
  tools: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 12 },
  color: { width: 32, height: 32, padding: 0, borderRadius: '50%' },
  canvas: { width: '100%', maxWidth: WIDTH, border: '1px solid #aaa', touchAction: 'none' },
}

export default DrawingPad
