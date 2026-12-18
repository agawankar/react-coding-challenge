import { useEffect, useState } from 'react'
import { photos } from './data'

const ImageGallery = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const isOpen = openIndex !== null

  const move = (step) => {
    setOpenIndex((prev) => (prev + step + photos.length) % photos.length)
  }

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenIndex(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <div style={styles.grid}>
        {photos.map(({ src, alt }, index) => (
          <button key={src} type="button" style={styles.thumbnail} onClick={() => setOpenIndex(index)}>
            <img src={src} alt={alt} style={styles.thumbnailImage} />
          </button>
        ))}
      </div>
      {isOpen && (
        <div role="dialog" aria-modal="true" aria-label="Photo" style={styles.lightbox}>
          <img src={photos[openIndex].src} alt={photos[openIndex].alt} style={styles.photo} />
          <div style={styles.controls}>
            <button type="button" onClick={() => move(-1)}>Prev</button>
            <button type="button" autoFocus onClick={() => setOpenIndex(null)}>Close</button>
            <button type="button" onClick={() => move(1)}>Next</button>
          </div>
        </div>
      )}
    </>
  )
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 },
  thumbnail: { padding: 0, border: 0 },
  thumbnailImage: { display: 'block', width: '100%', height: 130, objectFit: 'cover' },
  lightbox: {
    position: 'fixed',
    inset: 0,
    zIndex: 999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
  },
  photo: { maxWidth: '100%', maxHeight: '80vh' },
  controls: { display: 'flex', gap: 8 },
}

export default ImageGallery
