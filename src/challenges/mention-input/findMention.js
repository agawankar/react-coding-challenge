// The @word being typed at the cursor, or null. It must start a word, so the
// @ in an email address does not count.
export const findMention = (text, cursor) => {
  const match = /(?:^|\s)@(\w*)$/.exec(text.slice(0, cursor))
  if (!match) return null
  const query = match[1]
  return { query, start: cursor - query.length - 1, end: cursor }
}
