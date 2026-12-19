import { useState } from 'react'

const initialComments = [
  { id: 1, parentId: null, name: 'Asha', text: 'Which trek is good for beginners?' },
  { id: 2, parentId: 1, name: 'Ravi', text: 'Start with Rajmachi. The path is easy to follow.' },
  { id: 3, parentId: 2, name: 'Meera', text: 'Go after the rains, it is slippery before.' },
  { id: 4, parentId: null, name: 'Kabir', text: 'Does anyone have a spare tent?' },
]

// Shows itself for every reply, so threads can go to any depth
const Comment = ({ comment, comments, onReply }) => {
  const [replying, setReplying] = useState(false)
  const [open, setOpen] = useState(true)
  const [text, setText] = useState('')
  const replies = comments.filter(({ parentId }) => parentId === comment.id)

  const submit = (event) => {
    event.preventDefault()
    if (!text.trim()) return
    onReply(comment.id, text.trim())
    setText('')
    setReplying(false)
    setOpen(true)
  }

  return (
    <li style={styles.comment}>
      <strong>{comment.name}</strong>
      <p style={styles.text}>{comment.text}</p>
      <div style={styles.actions}>
        <button type="button" onClick={() => setReplying(!replying)}>{replying ? 'Cancel' : 'Reply'}</button>
        {replies.length > 0 && (
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Hide' : 'Show'} replies ({replies.length})
          </button>
        )}
      </div>
      {replying && (
        <form onSubmit={submit} style={styles.actions}>
          <input autoFocus aria-label={`Reply to ${comment.name}`} value={text} onChange={(e) => setText(e.target.value)} />
          <button type="submit">Send</button>
        </form>
      )}
      {open && replies.length > 0 && (
        <ul style={styles.replies}>
          {replies.map((reply) => (
            <Comment key={reply.id} comment={reply} comments={comments} onReply={onReply} />
          ))}
        </ul>
      )}
    </li>
  )
}

const NestedComments = () => {
  // A flat list: adding a reply is one new item, not a change deep in a tree
  const [comments, setComments] = useState(initialComments)

  const addReply = (parentId, text) =>
    setComments((current) => [...current, { id: current.length + 1, parentId, name: 'You', text }])

  return (
    <ul style={styles.list}>
      {comments
        .filter(({ parentId }) => parentId === null)
        .map((comment) => (
          <Comment key={comment.id} comment={comment} comments={comments} onReply={addReply} />
        ))}
    </ul>
  )
}

const styles = {
  list: { margin: 0, padding: 0, listStyle: 'none' },
  comment: { marginBottom: 16 },
  text: { margin: '4px 0 8px' },
  actions: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  replies: { margin: '12px 0 0', paddingLeft: 18, listStyle: 'none', borderLeft: '2px solid #ddd' },
}

export default NestedComments
