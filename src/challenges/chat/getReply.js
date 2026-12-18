const replies = [
  { words: ['hour', 'open', 'close'], text: 'We are open from 9 to 6, Monday to Saturday.' },
  { words: ['deliver', 'ship'], text: 'Delivery takes two to four days.' },
  { words: ['return', 'refund'], text: 'You can return anything within 14 days.' },
]

export const getReply = (message) => {
  const text = message.toLowerCase()
  const match = replies.find(({ words }) => words.some((word) => text.includes(word)))
  return match?.text ?? 'I only know about opening hours, delivery and returns.'
}
