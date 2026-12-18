'use client'

import { useState } from 'react'

const SourceViewer = ({ files }) => {
  const [activeName, setActiveName] = useState(files[0].name)
  const { code } = files.find(({ name }) => name === activeName)

  return (
    <div className="shell-source">
      <div className="shell-files" role="group" aria-label="Files">
        {files.map(({ name }) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === activeName}
            onClick={() => setActiveName(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <pre tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default SourceViewer
