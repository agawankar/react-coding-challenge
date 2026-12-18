import { useState } from 'react'

const tabs = [
  { id: 'overview', label: 'Overview', content: 'A 14-inch laptop with an all-day battery.' },
  { id: 'specs', label: 'Specs', content: '16 GB memory, 512 GB storage, 1.3 kg.' },
  { id: 'reviews', label: 'Reviews', content: 'Rated 4.6 out of 5 by 218 customers.' },
]

const Tabs = () => {
  const [activeId, setActiveId] = useState(tabs[0].id)
  const activeTab = tabs.find(({ id }) => id === activeId)

  return (
    <>
      <div role="tablist" style={styles.list}>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={id === activeId}
            style={id === activeId ? { ...styles.tab, ...styles.active } : styles.tab}
            onClick={() => setActiveId(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-labelledby={`tab-${activeId}`} style={styles.panel}>
        {activeTab.content}
      </div>
    </>
  )
}

const styles = {
  list: { display: 'flex', borderBottom: '1px solid #ccc' },
  tab: { border: 0, borderBottom: '3px solid transparent', borderRadius: 0, background: 'none' },
  active: { borderBottom: '3px solid teal', fontWeight: 'bold' },
  panel: { padding: 16 },
}

export default Tabs
