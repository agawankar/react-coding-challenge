import { useRef, useState } from 'react'

const paragraphs = [
  'Start with a warm bowl. Cold glass slows the yeast, and the first hour matters most.',
  'Mix the flour and water before adding salt. Leave it for twenty minutes and the dough will stretch instead of tearing.',
  'Fold the dough every half hour. Four folds are enough. Between them, cover the bowl and leave it alone.',
  'Shape it gently. The bubbles inside took hours to form, and pressing hard will lose them.',
  'Rest it overnight in the fridge. Slow rising brings out the flavour and makes the dough easier to score.',
  'Heat the oven and a heavy pot for at least forty minutes. The trapped steam gives the crust its crackle.',
  'Bake it covered for twenty minutes, then uncovered until it is deep brown.',
  'Wait for the loaf to cool before cutting. The inside is still setting while it is warm.',
]

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0)
  const scrollRef = useRef(null)

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
    setProgress((scrollTop / (scrollHeight - clientHeight)) * 100)
  }

  return (
    <div style={styles.container}>
      <div style={styles.track}>
        <div style={{ ...styles.bar, width: `${progress}%` }} />
      </div>
      <div ref={scrollRef} tabIndex={0} style={styles.article} onScroll={handleScroll}>
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <p>{Math.round(progress)}% read</p>
      <button
        type="button"
        disabled={progress === 0}
        onClick={() => scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to top
      </button>
    </div>
  )
}

const styles = {
  container: { maxWidth: 480 },
  track: { height: 6, backgroundColor: '#ddd' },
  bar: { height: '100%', backgroundColor: 'teal' },
  article: { height: 240, padding: '0 14px', overflowY: 'auto', border: '1px solid #ddd' },
}

export default ScrollProgress
