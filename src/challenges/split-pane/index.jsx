import { useRef, useState } from 'react'

const MIN = 20
const MAX = 80

const SplitPane = () => {
  const [leftWidth, setLeftWidth] = useState(40)
  const containerRef = useRef(null)

  const resize = (percent) => setLeftWidth(Math.min(MAX, Math.max(MIN, percent)))

  const handlePointerDown = (e) => {
    // Keeps sending moves to the divider when the pointer gets ahead of it
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const { left, width } = containerRef.current.getBoundingClientRect()
    resize(((e.clientX - left) / width) * 100)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') resize(leftWidth - 5)
    if (e.key === 'ArrowRight') resize(leftWidth + 5)
  }

  return (
    <div ref={containerRef} style={styles.container}>
      <div style={{ ...styles.pane, width: `${leftWidth}%` }}>Files</div>
      <div
        role="separator"
        aria-label="Resize panels"
        aria-orientation="vertical"
        aria-valuenow={Math.round(leftWidth)}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        tabIndex={0}
        style={styles.divider}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
      />
      <div style={{ ...styles.pane, flex: 1 }}>Editor</div>
    </div>
  )
}

const styles = {
  container: { display: 'flex', height: 260, border: '1px solid #aaa' },
  pane: { padding: 14, overflow: 'auto' },
  divider: { width: 10, backgroundColor: '#ccc', cursor: 'col-resize', touchAction: 'none' },
}

export default SplitPane
