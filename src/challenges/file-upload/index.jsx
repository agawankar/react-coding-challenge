import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { readImage } from './readImage'

const MAX_SIZE = 2 * 1024 * 1024

const FileUpload = () => {
  const [images, setImages] = useState([])
  const [errors, setErrors] = useState([])

  const addFiles = async (fileList) => {
    const files = [...fileList]
    const isValid = ({ type, size }) => type.startsWith('image/') && size <= MAX_SIZE

    setErrors(files.filter((file) => !isValid(file)).map(({ name }) => `${name} is not an image under 2 MB`))
    const added = await Promise.all(
      files.filter(isValid).map(async (file) => ({
        id: uuidv4(),
        name: file.name,
        src: await readImage(file),
      }))
    )
    setImages((prev) => [...prev, ...added])
  }

  const handleDrop = (e) => {
    e.preventDefault()
    addFiles(e.dataTransfer.files)
  }

  const handleChange = (e) => {
    addFiles(e.target.files)
    // Lets the same file be chosen again after it is removed
    e.target.value = ''
  }

  return (
    <>
      <label style={styles.dropzone} onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
        Drop images here, or choose files
        <input type="file" accept="image/*" multiple onChange={handleChange} />
      </label>
      {errors.map((error) => (
        <p key={error} role="alert">{error}</p>
      ))}
      <div style={styles.previews}>
        {images.map(({ id, name, src }) => (
          <div key={id} style={styles.preview}>
            <img src={src} alt={name} style={styles.image} />
            <button
              type="button"
              aria-label={`Remove ${name}`}
              onClick={() => setImages((prev) => prev.filter((image) => image.id !== id))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

const styles = {
  dropzone: {
    display: 'grid',
    justifyItems: 'center',
    gap: 12,
    padding: 32,
    border: '2px dashed #aaa',
    borderRadius: 6,
  },
  previews: { display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 },
  preview: { display: 'grid', gap: 6, width: 120 },
  image: { width: 120, height: 90, objectFit: 'cover' },
}

export default FileUpload
