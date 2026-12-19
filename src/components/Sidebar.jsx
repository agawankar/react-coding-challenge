'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { challenges, groupByCategory } from '../challenges/registry'

const Sidebar = ({ open, onNavigate }) => {
  const { slug: activeSlug } = useParams()
  const [query, setQuery] = useState('')
  const [openTopics, setOpenTopics] = useState([])
  const searchRef = useRef(null)

  // Picks up anything typed before React took over the server HTML
  useEffect(() => setQuery(searchRef.current.value), [])

  const term = query.trim().toLowerCase()
  const groups = groupByCategory(
    challenges.filter(({ title }) => title.toLowerCase().includes(term))
  )

  const toggleTopic = (category) =>
    setOpenTopics((topics) =>
      topics.includes(category) ? topics.filter((topic) => topic !== category) : [...topics, category]
    )

  return (
    <aside id="shell-sidebar" className={open ? 'shell-sidebar is-open' : 'shell-sidebar'}>
      <Link href="/" className="shell-brand" onClick={onNavigate}>React Coding Challenge</Link>
      <input
        ref={searchRef}
        type="search"
        className="shell-search"
        placeholder={`Search ${challenges.length} challenges`}
        aria-label="Search challenges"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <nav className="shell-nav" aria-label="Challenges">
        {groups.length === 0 && <p className="shell-nav-empty">No matches</p>}
        {groups.map(({ category, items }) => (
          <section key={category}>
            <h2>
              {/* Search results are always shown, so there is nothing to toggle */}
              {term ? category : (
                <button
                  type="button"
                  className={items.some(({ slug }) => slug === activeSlug) ? 'is-current' : undefined}
                  aria-expanded={openTopics.includes(category)}
                  onClick={() => toggleTopic(category)}
                >
                  {category}
                </button>
              )}
            </h2>
            <ul hidden={!term && !openTopics.includes(category)}>
              {items.map(({ slug, title }) => (
                <li key={slug}>
                  <Link
                    href={`/challenges/${slug}`}
                    prefetch={false}
                    aria-current={slug === activeSlug ? 'page' : undefined}
                    onClick={onNavigate}
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
