import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import ReviewForm from './ReviewForm'

const initialReviews = [
  { id: '1', name: 'Anika', rating: 5, comment: 'Quiet, and the battery lasts all week.', votes: 8, hasVoted: false },
  { id: '2', name: 'Tomas', rating: 3, comment: 'Good sound. The case scratches easily.', votes: 12, hasVoted: false },
  { id: '3', name: 'Leela', rating: 4, comment: 'Comfortable on long flights.', votes: 5, hasVoted: false },
]

const FeedbackReviews = () => {
  const [reviews, setReviews] = useState(initialReviews)
  const [filter, setFilter] = useState(0)

  const average = reviews.reduce((sum, { rating }) => sum + rating, 0) / reviews.length
  const visible = reviews
    .filter(({ rating }) => !filter || rating === filter)
    .toSorted((a, b) => b.votes - a.votes)

  const handleAdd = (review) => {
    setReviews([...reviews, { ...review, id: uuidv4(), votes: 0, hasVoted: false }])
  }

  const handleVote = (id) => {
    setReviews(
      reviews.map((review) =>
        review.id === id
          ? { ...review, hasVoted: !review.hasVoted, votes: review.votes + (review.hasVoted ? -1 : 1) }
          : review
      )
    )
  }

  return (
    <>
      <p style={styles.average}>{`${average.toFixed(1)} out of 5, from ${reviews.length} reviews`}</p>
      {[5, 4, 3, 2, 1].map((stars) => {
        const count = reviews.filter(({ rating }) => rating === stars).length
        return (
          <button
            key={stars}
            type="button"
            aria-pressed={filter === stars}
            aria-label={`${stars} stars, ${count} reviews`}
            style={filter === stars ? { ...styles.bar, ...styles.active } : styles.bar}
            onClick={() => setFilter(filter === stars ? 0 : stars)}
          >
            {stars} ★
            <span style={styles.track}>
              <span style={{ ...styles.fill, width: `${(count / reviews.length) * 100}%` }} />
            </span>
            {count}
          </button>
        )
      })}

      {visible.map(({ id, name, rating, comment, votes, hasVoted }) => (
        <article key={id} style={styles.review}>
          <strong>{name}</strong> {'★'.repeat(rating)}
          <p>{comment}</p>
          <button type="button" aria-pressed={hasVoted} onClick={() => handleVote(id)}>
            Helpful ({votes})
          </button>
        </article>
      ))}
      {visible.length === 0 && <p>No reviews with this rating</p>}

      <ReviewForm onSubmit={handleAdd} />
    </>
  )
}

const styles = {
  average: { marginTop: 0, fontSize: 20 },
  bar: { display: 'flex', alignItems: 'center', gap: 10, width: '100%', maxWidth: 360, padding: '2px 8px', border: 0, background: 'none' },
  active: { background: '#dcefec' },
  track: { flex: 1, height: 8, backgroundColor: '#ddd' },
  fill: { display: 'block', height: '100%', backgroundColor: 'orange' },
  review: { padding: '14px 0', borderBottom: '1px solid #ddd' },
}

export default FeedbackReviews
