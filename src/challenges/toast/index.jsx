import { useCallback, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import Toast from './Toast'

const messages = {
  success: 'Your changes were saved',
  error: 'The file could not be uploaded',
  info: 'A new version is available',
}

const ToastDemo = () => {
  const [toasts, setToasts] = useState([])

  const showToast = (type) => {
    setToasts((prev) => [...prev, { id: uuidv4(), type, message: messages[type] }])
  }

  // Stable, so a new toast does not restart the timers of the others
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  return (
    <>
      <div style={styles.buttons}>
        {Object.keys(messages).map((type) => (
          <button key={type} type="button" onClick={() => showToast(type)}>
            Show {type}
          </button>
        ))}
      </div>
      <div role="status" style={styles.stack}>
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onDismiss={dismissToast} />
        ))}
      </div>
    </>
  )
}

const styles = {
  buttons: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  stack: { position: 'fixed', right: 16, bottom: 16, display: 'grid', gap: 8, zIndex: 10 },
}

export default ToastDemo
