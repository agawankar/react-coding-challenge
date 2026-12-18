import { useState } from 'react'

const usePrevious = (value) => {
  const [current, setCurrent] = useState(value)
  const [previous, setPrevious] = useState(undefined)

  // Setting state while rendering is allowed behind a condition like this one.
  // React renders again at once, before anything reaches the screen.
  if (value !== current) {
    setPrevious(current)
    setCurrent(value)
  }

  return previous
}

export default usePrevious
