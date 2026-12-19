'use client'

import { useState } from 'react'
import ChallengePreview from './ChallengePreview'
import ErrorBoundary from './ErrorBoundary'
import SourceViewer from './SourceViewer'

const TABS = ['Preview', 'Code']

const ChallengeView = ({ slug, files, credit }) => {
  const [tab, setTab] = useState('Preview')

  return (
    <>
      <div className="shell-tabs" role="group" aria-label="View">
        {TABS.map((name) => (
          <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
            {name}
          </button>
        ))}
        <span className="shell-credit">{credit}</span>
      </div>
      {/* Kept mounted so switching to Code does not reset the demo */}
      <div className="shell-preview" hidden={tab !== 'Preview'}>
        <ErrorBoundary>
          <ChallengePreview slug={slug} />
        </ErrorBoundary>
      </div>
      {tab === 'Code' && <SourceViewer files={files} />}
    </>
  )
}

export default ChallengeView
