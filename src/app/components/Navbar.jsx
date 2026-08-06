'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const closeMenu = () => setMenuOpen(false)

  const linkClass = (href) =>
    `hover:text-[var(--accent)] transition whitespace-nowrap ${pathname === href ? 'text-[var(--accent)] font-semibold' : 'text-gray-700'}`

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm px-4 lg:px-8 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 font-heading text-lg lg:text-2xl font-bold text-[var(--accent)]" onClick={closeMenu}>
        <svg width="28" height="28" viewBox="0 0 100 100" className="shrink-0">
          <rect width="100" height="100" rx="20" fill="#1e3a5f"/>
          <path d="M30 55 C30 45, 40 40, 45 48 C50 40, 60 45, 60 55 C60 65, 50 72, 45 78 C40 72, 30 65, 30 55 Z" fill="#eaf2fb"/>
        </svg>
       <span>Caring Hands Caregiver</span>
      </Link>

      <ul className="hidden md:flex gap-8 text-sm font-medium items-center">
        <li><Link href="/" className={linkClass('/')}>Home</Link></li>
        <li><Link href="/services" className={linkClass('/services')}>Services</Link></li>
        <li><Link href="/about" className={linkClass('/about')}>About</Link></li>
        <li><Link href="/contact" className={linkClass('/contact')}>Contact</Link></li>
      </ul>

      <a href="tel:7033951701" className="hidden md:inline-block bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition text-white px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">
        Call (703) 395-1701
      </a>

      <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
        <span className={`block w-6 h-0.5 bg-gray-800 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-gray-800 transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-gray-800 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>

      {menuOpen && (
        <ul className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col gap-4 p-6">
          <li><Link href="/" onClick={closeMenu} className={linkClass('/')}>Home</Link></li>
          <li><Link href="/services" onClick={closeMenu} className={linkClass('/services')}>Services</Link></li>
          <li><Link href="/about" onClick={closeMenu} className={linkClass('/about')}>About</Link></li>
          <li><Link href="/contact" onClick={closeMenu} className={linkClass('/contact')}>Contact</Link></li>
          <li>
            <a href="tel:7033951701" className="inline-block bg-[var(--accent)] text-white px-5 py-2 rounded-lg text-sm font-semibold">
              Call (703) 395-1701
            </a>
          </li>
        </ul>
      )}
    </nav>
  )
}