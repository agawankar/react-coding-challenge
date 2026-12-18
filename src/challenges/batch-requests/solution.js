// Collects the ids asked for within a short time and fetches them in one call.
// fetchMany receives an array of ids and resolves to results in the same order.
export const createBatcher = (fetchMany, wait = 10) => {
  let pending = new Map()

  const flush = async () => {
    const batch = pending
    // Requests from here on belong to the next batch
    pending = new Map()
    try {
      const results = await fetchMany([...batch.keys()])
      ;[...batch.values()].forEach(({ resolve }, index) => resolve(results[index]))
    } catch (error) {
      batch.forEach(({ reject }) => reject(error))
    }
  }

  return (id) => {
    if (pending.size === 0) setTimeout(flush, wait)
    // Asking for the same id twice shares one promise
    if (!pending.has(id)) pending.set(id, Promise.withResolvers())
    return pending.get(id).promise
  }
}
