import { useEffect } from 'react'

const useClickOutside = (ref, onClickOutside) => {
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClickOutside()
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [ref, onClickOutside])
}

export default useClickOutside
