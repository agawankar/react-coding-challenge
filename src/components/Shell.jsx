'use client'

import Link from 'next/link'
import { useState } from 'react'
import Sidebar from './Sidebar'

const Shell = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="shell">
      <header className="shell-topbar">
        <button
          type="button"
          className="shell-menu-button"
          aria-expanded={menuOpen}
          aria-controls="shell-sidebar"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <Link href="/" onClick={closeMenu}>React Coding Challenge</Link>
      </header>
      <Sidebar open={menuOpen} onNavigate={closeMenu} />
      <main className="shell-main">{children}</main>
    </div>
  )
}

export default Shell
