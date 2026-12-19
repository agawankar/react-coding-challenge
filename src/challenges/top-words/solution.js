export const getTopWords = (text, limit) => {
  // \p{L} and \p{M} cover letters in any language, \p{N} covers numbers
  const words = text.toLowerCase().match(/[\p{L}\p{M}\p{N}']+/gu) ?? []
  const counts = new Map()
  words.forEach((word) => counts.set(word, (counts.get(word) ?? 0) + 1))

  return [...counts]
    .sort(([wordA, a], [wordB, b]) => b - a || wordA.localeCompare(wordB))
    .slice(0, limit)
}
