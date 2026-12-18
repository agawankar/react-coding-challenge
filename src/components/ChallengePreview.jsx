'use client'

import { Suspense, lazy, useSyncExternalStore } from 'react'
import { challenges } from '../challenges/registry'

const components = Object.fromEntries(
  challenges.map(({ slug }) => [slug, lazy(() => import(`../challenges/${slug}/index.jsx`))])
)

const subscribe = () => () => {}

// Challenges use the window, the clock and random numbers, so they only render
// in the browser. Server HTML would not match.
const ChallengePreview = ({ slug }) => {
  const isBrowser = useSyncExternalStore(subscribe, () => true, () => false)
  const Challenge = components[slug]

  return (
    <div className="challenge" data-challenge={slug}>
      {isBrowser ? (
        <Suspense fallback={<p>Loading…</p>}>
          <Challenge />
        </Suspense>
      ) : (
        <p>Loading…</p>
      )}
    </div>
  )
}

export default ChallengePreview
