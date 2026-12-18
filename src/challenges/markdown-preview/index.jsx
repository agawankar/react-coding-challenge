import { useState } from 'react'
import { parseBlocks, parseInline } from './parseMarkdown'

const sample = `# Trip notes

We leave on **Friday** and come back on *Monday*.

- Pack a raincoat
- Download the \`offline\` map
- Read the [packing guide](https://example.com)

## Budget

About 8,000 each.`

const Inline = ({ text }) =>
  parseInline(text).map(({ type, text, href }, index) => {
    if (type === 'bold') return <strong key={index}>{text}</strong>
    if (type === 'italic') return <em key={index}>{text}</em>
    if (type === 'code') return <code key={index}>{text}</code>
    if (type === 'link') return <a key={index} href={href}>{text}</a>
    return <span key={index}>{text}</span>
  })

const Block = ({ block }) => {
  if (block.type === 'heading') {
    const Heading = `h${block.level}`
    return <Heading><Inline text={block.text} /></Heading>
  }
  if (block.type === 'list') {
    return (
      <ul>
        {block.items.map((item, index) => (
          <li key={index}><Inline text={item} /></li>
        ))}
      </ul>
    )
  }
  return <p><Inline text={block.text} /></p>
}

const MarkdownPreview = () => {
  const [text, setText] = useState(sample)

  return (
    <div style={styles.columns}>
      <textarea
        rows={16}
        aria-label="Markdown"
        style={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div data-testid="preview" style={styles.preview}>
        {parseBlocks(text).map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </div>
    </div>
  )
}

const styles = {
  columns: { display: 'flex', flexWrap: 'wrap', gap: 20 },
  input: { flex: '1 1 260px', minWidth: 0, fontFamily: 'monospace' },
  preview: { flex: '1 1 260px', minWidth: 0, overflowWrap: 'anywhere' },
}

export default MarkdownPreview
