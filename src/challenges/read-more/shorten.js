// Cuts at the last space that fits, so no word is split
export const shorten = (text, limit) => {
  if (text.length <= limit) return text
  // One extra character tells a finished word from a cut one
  const end = text.slice(0, limit + 1).lastIndexOf(' ')
  return `${text.slice(0, end > 0 ? end : limit)}…`
}
