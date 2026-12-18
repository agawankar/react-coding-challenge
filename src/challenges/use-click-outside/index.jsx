import { useRef, useState } from 'react'
import useClickOutside from './useClickOutside'

const UseClickOutsideDemo = () => {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  useClickOutside(menuRef, () => setIsOpen(false))

  return (
    <div ref={menuRef} style={styles.menu}>
      <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        Account
      </button>
      {isOpen && (
        <div style={styles.panel}>
          Signed in as Nina. Click anywhere outside this box to close it.
        </div>
      )}
    </div>
  )
}

const styles = {
  menu: { width: 240 },
  panel: { marginTop: 8, padding: 14, border: '1px solid #aaa', borderRadius: 6 },
}

export default UseClickOutsideDemo
