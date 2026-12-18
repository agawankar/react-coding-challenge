import { useEffect, useRef } from 'react'

// Pass null as the delay to pause
const useInterval = (callback, delay) => {
  const latestCallback = useRef(callback)

  // Always call the newest callback, so it never sees old state
  useEffect(() => {
    latestCallback.current = callback
  }, [callback])

  useEffect(() => {
    if (delay === null) return
    const interval = setInterval(() => latestCallback.current(), delay)
    return () => clearInterval(interval)
  }, [delay])
}

export default useInterval
