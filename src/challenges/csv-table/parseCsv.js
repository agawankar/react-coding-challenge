// Reads one character at a time, because commas and line breaks mean nothing
// special inside quotes. Two quotes in a row stand for one.
export const parseCsv = (text) => {
  const rows = [[]]
  let cell = ''
  let inQuotes = false

  const endCell = () => {
    rows.at(-1).push(cell)
    cell = ''
  }

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (inQuotes) {
      if (char !== '"') cell += char
      else if (text[i + 1] === '"') {
        cell += '"'
        i++
      } else inQuotes = false
    } else if (char === '"') inQuotes = true
    else if (char === ',') endCell()
    else if (char === '\n') {
      endCell()
      rows.push([])
    } else if (char !== '\r') cell += char
  }
  endCell()

  // Blank lines become rows with a single empty cell
  return rows.filter((row) => row.length > 1 || row[0] !== '')
}
