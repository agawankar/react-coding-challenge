import { useEffect, useState } from 'react'

const MENU_WIDTH = 140
const MENU_HEIGHT = 114

const actions = ['Copy', 'Rename', 'Delete']

const ContextMenu = () => {
  const [position, setPosition] = useState(null)
  const [lastAction, setLastAction] = useState('')
  const isOpen = position !== null

  useEffect(() => {
    if (!isOpen) return
    const close = () => setPosition(null)
    const handleKeyDown = (e) => e.key === 'Escape' && close()

    window.addEventListener('click', close)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('click', close)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleContextMenu = (e) => {
    e.preventDefault()
    const area = e.currentTarget
    const { left, top } = area.getBoundingClientRect()
    // Positions start inside the border, which clientLeft and clientTop measure.
    // Math.min keeps the menu inside the area when opened near an edge.
    setPosition({
      left: Math.min(e.clientX - left - area.clientLeft, area.clientWidth - MENU_WIDTH),
      top: Math.min(e.clientY - top - area.clientTop, area.clientHeight - MENU_HEIGHT),
    })
  }

  return (
    <>
      <div style={styles.area} onContextMenu={handleContextMenu}>
        Right-click anywhere in this box
        {isOpen && (
          <div role="menu" style={{ ...styles.menu, ...position }}>
            {actions.map((action) => (
              <button
                key={action}
                type="button"
                role="menuitem"
                style={styles.item}
                onClick={() => setLastAction(action)}
              >
                {action}
              </button>
            ))}
          </div>
        )}
      </div>
      {lastAction && <p>You chose {lastAction}</p>}
    </>
  )
}

const styles = {
  area: {
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    height: 260,
    border: '2px dashed #aaa',
    borderRadius: 6,
  },
  menu: {
    position: 'absolute',
    width: MENU_WIDTH,
    height: MENU_HEIGHT,
    border: '1px solid #aaa',
    backgroundColor: 'white',
  },
  item: { display: 'block', width: '100%', height: 37, border: 0, borderRadius: 0, textAlign: 'left' },
}

export default ContextMenu
