import { useEffect, useState } from 'react'

const useKeyPress = (targetKey) => {
  const [isPressed, setIsPressed] = useState(false)

  useEffect(() => {
    // Holding Shift turns "a" into "A", so compare without case
    const isTarget = (e) => e.key.toLowerCase() === targetKey.toLowerCase()
    const handleKeyDown = (e) => isTarget(e) && setIsPressed(true)
    const handleKeyUp = (e) => isTarget(e) && setIsPressed(false)
    // The key may be let go while another window has focus
    const handleBlur = () => setIsPressed(false)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [targetKey])

  return isPressed
}

export default useKeyPress
