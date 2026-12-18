import useLocalStorage from './useLocalStorage'

const UseLocalStorageDemo = () => {
  const [note, setNote] = useLocalStorage('challenges.note', '')

  return (
    <>
      <p>Write a note, then reload the page. It will still be here.</p>
      <textarea
        rows={5}
        aria-label="Note"
        style={styles.note}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button type="button" disabled={!note} onClick={() => setNote('')}>Clear</button>
    </>
  )
}

const styles = {
  note: { display: 'block', width: '100%', maxWidth: 440, marginBottom: 10, padding: 8, font: 'inherit' },
}

export default UseLocalStorageDemo
