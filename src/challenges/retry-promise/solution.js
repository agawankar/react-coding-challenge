const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Waits delay, then twice as long, then four times as long, and so on.
// That gives a struggling server room to recover.
export const retry = async (fn, { attempts = 3, delay = 100 } = {}) => {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn(attempt)
    } catch (error) {
      // Pass on the last error, so the caller learns why it failed
      if (attempt >= attempts) throw error
      await wait(delay * 2 ** (attempt - 1))
    }
  }
}
