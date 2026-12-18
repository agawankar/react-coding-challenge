import { useState } from 'react'
import { shorten } from './shorten'

const review =
  'We stayed for three nights in October. The room was small but spotless, and the owner drew us a map of the best places to eat nearby. Breakfast was served on the roof with a view of the harbour. The only downside was the road outside, which gets busy early in the morning, so ask for a room at the back.'

const ReadMore = () => {
  const [expanded, setExpanded] = useState(false)

  return (
    <p style={styles.text}>
      {expanded ? review : shorten(review, 120)}{' '}
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Show less' : 'Read more'}
      </button>
    </p>
  )
}

const styles = {
  text: { maxWidth: 560, margin: 0 },
}

export default ReadMore
