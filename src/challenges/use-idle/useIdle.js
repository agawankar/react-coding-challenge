import { useEffect, useState } from 'react'

const events = ['pointermove', 'pointerdown', 'keydown', 'wheel']

const useIdle = (delay) => {
  const [isIdle, setIsIdle] = useState(false)

  useEffect(() => {
    let timer

    const restart = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setIsIdle(true), delay)
    }
    const handleActivity = () => {
      setIsIdle(false)
      restart()
    }

    restart()
    events.forEach((name) => window.addEventListener(name, handleActivity))
    return () => {
      clearTimeout(timer)
      events.forEach((name) => window.removeEventListener(name, handleActivity))
    }
  }, [delay])

  return isIdle
}

export default useIdle
