// A sliding window from start to end. When a character repeats, start moves
// past its last position. O(n), instead of checking every possible part.
export const getLongestUnique = (text) => {
  const lastSeen = new Map()
  let start = 0
  let longest = ''

  for (let end = 0; end < text.length; end++) {
    const previous = lastSeen.get(text[end])
    // Positions before start are already outside the window
    if (previous >= start) start = previous + 1
    lastSeen.set(text[end], end)
    if (end - start + 1 > longest.length) longest = text.slice(start, end + 1)
  }

  return longest
}
