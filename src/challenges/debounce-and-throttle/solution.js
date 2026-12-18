// Runs once the calls have stopped for the given time
export const debounce = (fn, delay) => {
  let timer

  // A regular function, so "this" is whatever the caller used
  function debounced(...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
  debounced.cancel = () => clearTimeout(timer)
  return debounced
}

// Runs at once, then at most once per interval. The last call is never lost.
export const throttle = (fn, interval) => {
  let isWaiting = false
  let latest = null

  return function throttled(...args) {
    if (isWaiting) {
      latest = { context: this, args }
      return
    }

    fn.apply(this, args)
    isWaiting = true
    setTimeout(() => {
      isWaiting = false
      if (!latest) return
      const { context, args } = latest
      latest = null
      throttled.apply(context, args)
    }, interval)
  }
}
