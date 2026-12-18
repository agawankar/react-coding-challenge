// Blocks are separated by blank lines: headings, lists and paragraphs
export const parseBlocks = (markdown) =>
  markdown
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const heading = /^(#{1,3}) (.+)$/.exec(block)
      if (heading) return { type: 'heading', level: heading[1].length, text: heading[2] }

      const lines = block.split('\n')
      if (lines.every((line) => line.startsWith('- '))) {
        return { type: 'list', items: lines.map((line) => line.slice(2)) }
      }
      return { type: 'paragraph', text: lines.join(' ') }
    })

// Only web links are accepted, so a link cannot run code with javascript:
const inlinePattern =
  /\*\*(?<bold>.+?)\*\*|\*(?<italic>.+?)\*|`(?<code>.+?)`|\[(?<label>.+?)\]\((?<href>https?:\/\/[^\s)]+)\)/g

// Returns plain data, not HTML. React then escapes whatever the user typed.
export const parseInline = (text) => {
  const parts = []
  let end = 0

  for (const match of text.matchAll(inlinePattern)) {
    const { bold, italic, code, label, href } = match.groups
    if (match.index > end) parts.push({ type: 'text', text: text.slice(end, match.index) })
    if (bold) parts.push({ type: 'bold', text: bold })
    else if (italic) parts.push({ type: 'italic', text: italic })
    else if (code) parts.push({ type: 'code', text: code })
    else parts.push({ type: 'link', text: label, href })
    end = match.index + match[0].length
  }

  if (end < text.length) parts.push({ type: 'text', text: text.slice(end) })
  return parts
}
