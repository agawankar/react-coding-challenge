import { useId, useState } from 'react'

const Tooltip = ({ text, position, children }) => {
  const [visible, setVisible] = useState(false)
  const id = useId()
  const show = () => setVisible(true)
  const hide = () => setVisible(false)

  return (
    <span
      style={styles.wrapper}
      aria-describedby={visible ? id : undefined}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <span id={id} role="tooltip" style={{ ...styles.tooltip, ...styles[position] }}>
          {text}
        </span>
      )}
    </span>
  )
}

const styles = {
  wrapper: { position: 'relative', display: 'inline-block' },
  tooltip: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 140,
    padding: '6px 8px',
    borderRadius: 4,
    backgroundColor: '#222',
    color: 'white',
    fontSize: 13,
    textAlign: 'center',
    pointerEvents: 'none',
  },
  top: { bottom: 'calc(100% + 8px)' },
  bottom: { top: 'calc(100% + 8px)' },
}

export default Tooltip
