export const getLongestStreak = (done) => {
  let longest = 0
  let current = 0
  for (const isDone of done) {
    current = isDone ? current + 1 : 0
    longest = Math.max(longest, current)
  }
  return longest
}
