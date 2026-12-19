// Keeps the promise, not the result, and only until it settles. This is not a
// cache: the next call after that gets fresh data.
export const shareRequests = (request) => {
  const pending = new Map()

  return (key) => {
    if (!pending.has(key)) {
      const promise = request(key).finally(() => pending.delete(key))
      pending.set(key, promise)
    }
    return pending.get(key)
  }
}
