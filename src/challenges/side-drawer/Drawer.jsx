import { useEffect } from 'react'

const Drawer = ({ title, isOpen, onClose, children }) => {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <>
      {isOpen && <div data-testid="backdrop" style={styles.backdrop} onClick={onClose} />}
      {/* Always rendered so it can slide. inert keeps the closed drawer out of reach. */}
      <div
        role="dialog"
        aria-label={title}
        inert={!isOpen}
        style={{
          ...styles.drawer,
          transform: isOpen ? 'none' : 'translateX(100%)',
          visibility: isOpen ? 'visible' : 'hidden',
        }}
      >
        <div style={styles.header}>
          <strong>{title}</strong>
          <button type="button" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </>
  )
}

const styles = {
  backdrop: { position: 'fixed', inset: 0, zIndex: 998, backgroundColor: 'rgba(0, 0, 0, 0.4)' },
  drawer: {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
    width: 280,
    padding: 18,
    backgroundColor: 'white',
    transition: 'transform 200ms, visibility 200ms',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
}

export default Drawer
