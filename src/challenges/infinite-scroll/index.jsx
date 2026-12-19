import { useEffect, useRef, useState } from 'react'

const PAGE_SIZE = 12
const TOTAL = 60
const photos = Array.from({ length: TOTAL }, (_, index) => `Photo ${index + 1}`)

const InfiniteScroll = () => {
  const [count, setCount] = useState(PAGE_SIZE)
  const boxRef = useRef(null)
  const endRef = useRef(null)
  const hasMore = count < TOTAL

  // Watches the last row instead of listening to every scroll event.
  // Runs again after each page, in case the new rows do not fill the box.
  useEffect(() => {
    if (!hasMore) return
    let timer = null
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || timer) return
        // Stands in for a request
        timer = setTimeout(() => setCount(count + PAGE_SIZE), 600)
      },
      { root: boxRef.current }
    )
    observer.observe(endRef.current)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [count, hasMore])

  return (
    <>
      <p role="status">{`Showing ${count} of ${TOTAL} photos`}</p>
      <div ref={boxRef} tabIndex={0} role="region" aria-label="Photos" style={styles.box}>
        {photos.slice(0, count).map((photo) => <div key={photo} style={styles.row}>{photo}</div>)}
        <div ref={endRef} style={styles.end}>{hasMore ? 'Loading more…' : 'That is all of them'}</div>
      </div>
    </>
  )
}

const styles = {
  box: { height: 320, overflowY: 'auto', border: '1px solid #ddd', borderRadius: 6 },
  row: { padding: '12px 16px', borderBottom: '1px solid #eee' },
  end: { padding: 16, color: '#555', textAlign: 'center' },
}

export default InfiniteScroll
