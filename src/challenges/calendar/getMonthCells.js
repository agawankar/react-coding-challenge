// The days of a month, after one null for each weekday before the 1st
export const getMonthCells = (month) => {
  const year = month.getFullYear()
  const index = month.getMonth()
  const blanks = Array(new Date(year, index, 1).getDay()).fill(null)
  // Day 0 of the next month is the last day of this one
  const dayCount = new Date(year, index + 1, 0).getDate()
  const days = Array.from({ length: dayCount }, (_, i) => new Date(year, index, i + 1))
  return [...blanks, ...days]
}
