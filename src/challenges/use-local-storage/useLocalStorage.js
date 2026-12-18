import { useEffect, useState } from 'react'

const readValue = (key, initialValue) => {
  try {
    const stored = localStorage.getItem(key)
    return stored === null ? initialValue : JSON.parse(stored)
  } catch {
    // Storage is blocked, or holds something that is not JSON
    return initialValue
  }
}

const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked. The value still works until a reload.
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
