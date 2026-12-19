// routes is a list of [from, to]. Each station sends parcels to one place.
// Runs in O(n): one pass to count, one to filter.
export const findStations = (routes, scanners) => {
  const hasScanner = new Set(scanners)
  const incoming = new Map()

  for (const [from, to] of routes) {
    // A station that sends to itself is not "another" station
    if (from !== to) incoming.set(to, (incoming.get(to) ?? 0) + 1)
  }

  return routes
    .filter(([from, to]) => incoming.get(from) >= 2 && hasScanner.has(to))
    .map(([from]) => from)
}
