import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// jsdom has no media queries
window.matchMedia = () => ({
  matches: false,
  addEventListener: () => {},
  removeEventListener: () => {},
})

// jsdom has no layout, so nothing ever scrolls into view
window.IntersectionObserver = class {
  observe() {}
  disconnect() {}
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})
