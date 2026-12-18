import { useState } from 'react'

const root = {
  name: 'Home',
  folders: [
    {
      name: 'Documents',
      folders: [{ name: 'Invoices', folders: [{ name: '2026' }, { name: '2025' }] }, { name: 'Letters' }],
    },
    { name: 'Photos', folders: [{ name: 'Goa trip' }, { name: 'Family' }] },
  ],
}

const Breadcrumbs = () => {
  // Every folder from the root to the open one
  const [path, setPath] = useState([root])
  const current = path.at(-1)

  return (
    <>
      <nav aria-label="Breadcrumb">
        {path.map((folder, index) => (
          <span key={folder.name}>
            {index > 0 && ' / '}
            {folder === current ? (
              <strong aria-current="page">{folder.name}</strong>
            ) : (
              <button type="button" style={styles.link} onClick={() => setPath(path.slice(0, index + 1))}>
                {folder.name}
              </button>
            )}
          </span>
        ))}
      </nav>
      <div style={styles.folders}>
        {current.folders?.map((folder) => (
          <button key={folder.name} type="button" onClick={() => setPath([...path, folder])}>
            📁 {folder.name}
          </button>
        ))}
        {!current.folders && <p>This folder is empty</p>}
      </div>
    </>
  )
}

const styles = {
  link: { padding: 0, border: 0, background: 'none', color: 'teal', textDecoration: 'underline' },
  folders: { display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 },
}

export default Breadcrumbs
