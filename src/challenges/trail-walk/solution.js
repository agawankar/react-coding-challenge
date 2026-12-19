// forks is a list of [marker, left, right]
export const walkTrail = (exits, forks, direction) => {
  const exitMarkers = new Set(exits)
  const nextAtFork = new Map(
    forks.map(([marker, left, right]) => [marker, direction === 'left' ? left : right])
  )
  // Past this marker there is nothing left to find
  const last = Math.max(...exits, ...nextAtFork.keys())
  const visited = new Set()
  let marker = 1

  while (marker <= last) {
    if (exitMarkers.has(marker)) return marker
    // The same marker always leads the same way, so coming back means a loop
    if (visited.has(marker)) return -1
    visited.add(marker)
    marker = nextAtFork.get(marker) ?? marker + 1
  }

  return -1
}
