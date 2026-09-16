'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const closeMenu = () => setMenuOpen(false)

  const linkClass = (href) =>
    `hover:text-[var(--accent)] transition whitespace-nowrap ${
      pathname === href
        ? 'text-[var(--accent)] font-semibold'
        : 'text-gray-700'
    }`

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm px-4 lg:px-8 py-3 lg:py-4 flex items-center justify-between">

      {/* =========================
          LOGO
      ========================== */}
      <Link
        href="/"
        className="flex items-center gap-2 font-heading text-base sm:text-lg lg:text-2xl font-bold text-[var(--accent)]"
        onClick={closeMenu}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 100 100"
          className="shrink-0"
        >
          <rect
            width="100"
            height="100"
            rx="20"
            fill="#1e3a5f"
          />

          <path
            d="M30 55 C30 45, 40 40, 45 48 C50 40, 60 45, 60 55 C60 65, 50 72, 45 78 C40 72, 30 65, 30 55 Z"
            fill="#eaf2fb"
          />
        </svg>

        <span>Caring Hands Caregiver</span>
      </Link>


      {/* =========================
          DESKTOP NAVIGATION
      ========================== */}
      <ul className="hidden md:flex gap-8 text-sm font-medium items-center">
        <li>
          <Link
            href="/"
            className={linkClass('/')}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/services"
            className={linkClass('/services')}
          >
            Services
          </Link>
        </li>

        <li>
          <Link
            href="/about"
            className={linkClass('/about')}
          >
            About
          </Link>
        </li>

        <li>
          <Link
            href="/contact"
            className={linkClass('/contact')}
          >
            Contact
          </Link>
        </li>
      </ul>


      {/* =========================
          DESKTOP PHONE NUMBERS
      ========================== */}
      <div className="hidden md:flex items-center gap-2">

        {/* Phone Icon */}
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#eaf2fb] text-[var(--accent)]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </span>


        {/* Phone Numbers */}
        <div className="flex flex-col leading-tight">

          <span className="text-xs text-gray-500 mb-0.5">
            Call us
          </span>

          <a
            href="tel:5714713222"
            className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition"
          >
            (571) 471-3222
          </a>
          <a
            href="tel:7033951701"
            className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition"
          >
            (703) 395-1701
          </a>

        </div>
      </div>


      {/* =========================
          MOBILE MENU BUTTON
      ========================== */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden flex flex-col gap-1.5 p-2"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span
          className={`block w-6 h-0.5 bg-gray-800 transition-transform ${
            menuOpen
              ? 'rotate-45 translate-y-2'
              : ''
          }`}
        />

        <span
          className={`block w-6 h-0.5 bg-gray-800 transition-opacity ${
            menuOpen
              ? 'opacity-0'
              : ''
          }`}
        />

        <span
          className={`block w-6 h-0.5 bg-gray-800 transition-transform ${
            menuOpen
              ? '-rotate-45 -translate-y-2'
              : ''
          }`}
        />
      </button>


      {/* =========================
          MOBILE MENU
      ========================== */}
      {menuOpen && (
        <ul className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col gap-4 p-6">

          {/* Home */}
          <li>
            <Link
              href="/"
              onClick={closeMenu}
              className={linkClass('/')}
            >
              Home
            </Link>
          </li>


          {/* Services */}
          <li>
            <Link
              href="/services"
              onClick={closeMenu}
              className={linkClass('/services')}
            >
              Services
            </Link>
          </li>


          {/* About */}
          <li>
            <Link
              href="/about"
              onClick={closeMenu}
              className={linkClass('/about')}
            >
              About
            </Link>
          </li>


          {/* Contact */}
          <li>
            <Link
              href="/contact"
              onClick={closeMenu}
              className={linkClass('/contact')}
            >
              Contact
            </Link>
          </li>


          {/* =========================
              MOBILE PHONE NUMBERS
          ========================== */}
          <li className="pt-3 border-t border-gray-100">

            <p className="text-xs text-gray-500 font-medium mb-2">
              Call us
            </p>

            <div className="flex flex-col gap-2">

              {/* First Number */}
              <a
                href="tel:7033951701"
                className="flex items-center gap-2 text-[var(--accent)] font-semibold text-sm hover:text-[var(--accent-hover)] transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>

                (571) 471-3222
              </a>


              {/* Second Number */}
              <a
                href="tel:5714713222"
                className="flex items-center gap-2 text-[var(--accent)] font-semibold text-sm hover:text-[var(--accent-hover)] transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>

                (703) 395-1701
              </a>

            </div>
          </li>

        </ul>
      )}

    </nav>
  )
}
