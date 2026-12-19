'use client'

import { Suspense, lazy, useSyncExternalStore } from 'react'
import { challenges, findChallenge } from '../challenges/registry'

const components = Object.fromEntries(
  challenges.map(({ slug }) => [slug, lazy(() => import(`../challenges/${slug}/index.jsx`))])
)

const subscribe = () => () => {}

// Most challenges use the window, the clock or random numbers, so they only
// render in the browser. Server HTML would not match. These topics start the
// same way every time, and their text in the HTML helps search engines.
const SERVER_CATEGORIES = ['HTML', 'JavaScript Questions', 'Interview Practice']

const ChallengePreview = ({ slug }) => {
  const isBrowser = useSyncExternalStore(subscribe, () => true, () => false)
  const Challenge = components[slug]
  const canRender = isBrowser || SERVER_CATEGORIES.includes(findChallenge(slug).category)

  return (
    <div className="challenge" data-challenge={slug}>
      {canRender ? (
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
