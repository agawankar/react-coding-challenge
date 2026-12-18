// Each worker takes the next task as soon as it is free, so one slow task does
// not hold up the rest, as it would with fixed batches.
export const runPool = async (tasks, limit) => {
  const results = Array(tasks.length)
  let next = 0

  const work = async () => {
    while (next < tasks.length) {
      const index = next++
      results[index] = await tasks[index]()
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, work))
  return results
}
