import { useState } from 'react'

const emptyReview = { name: '', rating: 0, comment: '' }

const ReviewForm = ({ onSubmit }) => {
  const [review, setReview] = useState(emptyReview)
  const [error, setError] = useState('')

  const update = (changes) => {
    setReview({ ...review, ...changes })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = review.name.trim()
    const comment = review.comment.trim()
    if (!name || !comment || !review.rating) {
      setError('Add your name, a rating and a comment')
      return
    }
    onSubmit({ name, comment, rating: review.rating })
    setReview(emptyReview)
  }

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <strong>Write a review</strong>
      <div role="group" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((stars) => (
          <button
            key={stars}
            type="button"
            aria-label={`Rate ${stars}`}
            aria-pressed={stars === review.rating}
            style={{ ...styles.star, color: stars <= review.rating ? 'darkorange' : '#999' }}
            onClick={() => update({ rating: stars })}
          >
            ★
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Your name"
        aria-label="Your name"
        value={review.name}
        onChange={(e) => update({ name: e.target.value })}
      />
      <textarea
        rows={3}
        placeholder="What did you think?"
        aria-label="Comment"
        value={review.comment}
        onChange={(e) => update({ comment: e.target.value })}
      />
      {error && <span role="alert">{error}</span>}
      <button type="submit">Post review</button>
    </form>
  )
}

const styles = {
  form: { display: 'grid', justifyItems: 'start', gap: 10, marginTop: 20 },
  star: { padding: 4, border: 0, background: 'none', fontSize: 24 },
}

export default ReviewForm
