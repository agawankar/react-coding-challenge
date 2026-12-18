// Without this, searching for "(" or "." would be read as a pattern
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const splitByMatch = (text, query) => {
  if (!query.trim()) return [{ text, isMatch: false }]

  // A capturing group makes split keep the matches, at every odd position
  return text
    .split(new RegExp(`(${escapeRegExp(query)})`, 'gi'))
    .map((part, index) => ({ text: part, isMatch: index % 2 === 1 }))
    .filter((part) => part.text)
}
