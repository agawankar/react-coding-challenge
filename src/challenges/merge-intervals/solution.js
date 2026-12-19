// Once sorted by start, a meeting can only overlap the block before it
export const mergeIntervals = (intervals) => {
  const merged = []

  for (const [start, end] of intervals.toSorted((a, b) => a[0] - b[0])) {
    const last = merged.at(-1)
    // Math.max, because the earlier meeting may be the one that ends later
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else merged.push([start, end])
  }

  return merged
}
