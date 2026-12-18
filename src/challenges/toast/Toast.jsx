import { useEffect } from 'react'

const DURATION = 4000

const colors = { success: '#1b7f4b', error: '#b3261e', info: '#1f5fa8' }

const Toast = ({ id, type, message, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), DURATION)
    return () => clearTimeout(timer)
  }, [id, onDismiss])

  return (
    <div style={{ ...styles.toast, backgroundColor: colors[type] }}>
      {message}
      <button type="button" aria-label="Dismiss" onClick={() => onDismiss(id)}>✕</button>
    </div>
  )
}

const styles = {
  toast: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    padding: '10px 14px',
    borderRadius: 6,
    color: 'white',
  },
}

export default Toast
