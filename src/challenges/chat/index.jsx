import { useEffect, useRef, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getReply } from './getReply'

const createMessage = (from, text) => ({ id: uuidv4(), from, text })

const Chat = () => {
  const [messages, setMessages] = useState(() => [
    createMessage('bot', 'Hello! Ask me about opening hours, delivery or returns.'),
  ])
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  const last = messages.at(-1)
  const isTyping = last.from === 'you'

  // The bot answers after a pause. A new message before then restarts the wait.
  useEffect(() => {
    if (last.from !== 'you') return
    const timer = setTimeout(() => {
      setMessages((prev) => [...prev, createMessage('bot', getReply(last.text))])
    }, 900)
    return () => clearTimeout(timer)
  }, [last])

  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setMessages([...messages, createMessage('you', input.trim())])
    setInput('')
  }

  return (
    <div style={styles.container}>
      <div ref={listRef} role="log" style={styles.messages}>
        {messages.map(({ id, from, text }) => (
          <div key={id} style={{ ...styles.message, ...styles[from] }}>{text}</div>
        ))}
        {isTyping && <small>Typing…</small>}
      </div>
      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write a message"
          aria-label="Message"
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

const styles = {
  container: { maxWidth: 420 },
  messages: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    height: 280,
    padding: 12,
    overflowY: 'auto',
    border: '1px solid #ccc',
  },
  message: { maxWidth: '80%', padding: '8px 12px', borderRadius: 10, overflowWrap: 'anywhere' },
  bot: { alignSelf: 'start', backgroundColor: '#eee' },
  you: { alignSelf: 'end', backgroundColor: '#cfe8ff' },
  form: { display: 'flex', gap: 8, marginTop: 10 },
  input: { flex: 1, minWidth: 0 },
}

export default Chat
