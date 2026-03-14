'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

// Trishul + coffee branch icon, cream-on-dark variant
const TrishulIconCream = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
    <path d="M20 8 L20 26" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 18 C14 14 17 10 20 8" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M26 18 C26 14 23 10 20 8" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 12 L14 18" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M26 12 L26 18" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 26 L20 36" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M16 28 L24 28" stroke="#FDF6EC" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 31 C15 30 12 31 11 33" stroke="#c8a882" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="33" r="2.5" fill="#c8a882" />
    <path d="M22 31 C25 30 28 31 29 33" stroke="#c8a882" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="29" cy="33" r="2.5" fill="#c8a882" />
  </svg>
)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '68px',
        backgroundColor: 'rgba(27, 67, 50, 0.97)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        boxShadow: '0 2px 16px rgba(0,0,0,0.18)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '11px' }}>
        <TrishulIconCream />
        <div style={{ lineHeight: 1 }}>
          <div
            style={{
              fontFamily: 'var(--font-playfair)',
              fontWeight: 700,
              fontSize: '15px',
              color: '#FDF6EC',
              letterSpacing: '0.1em',
              lineHeight: 1.15,
            }}
          >
            CHAMUNDESWARI
          </div>
          <div
            style={{
              fontFamily: 'var(--font-playfair)',
              fontWeight: 400,
              fontSize: '11px',
              color: '#c8a882',
              letterSpacing: '0.18em',
              lineHeight: 1.4,
            }}
          >
            TRANSPORTS
          </div>
          <div
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '10px',
              color: 'rgba(253,246,236,0.55)',
              letterSpacing: '0.06em',
              lineHeight: 1.4,
            }}
          >
            Virajpet · Coorg
          </div>
        </div>
      </Link>

      {/* Desktop nav links */}
      <ul
        style={{
          display: 'flex',
          gap: '36px',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
        className="ct-nav-desktop"
      >
        {navLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <li key={link.href} style={{ position: 'relative' }}>
              <Link
                href={link.href}
                style={{
                  color: isActive ? '#FDF6EC' : 'rgba(253,246,236,0.78)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontFamily: 'var(--font-inter)',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  paddingBottom: '4px',
                  borderBottom: isActive ? '2px solid #6B3A2A' : '2px solid transparent',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = '#FDF6EC'
                  if (!isActive) el.style.borderBottomColor = 'rgba(107,58,42,0.5)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = isActive ? '#FDF6EC' : 'rgba(253,246,236,0.78)'
                  if (!isActive) el.style.borderBottomColor = 'transparent'
                }}
              >
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>

      {/* Hamburger button (mobile) */}
      <button
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((prev) => !prev)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          color: '#FDF6EC',
          display: 'none',
        }}
        className="ct-nav-hamburger"
      >
        {menuOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        )}
      </button>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '68px',
            left: 0,
            right: 0,
            backgroundColor: 'rgba(27, 67, 50, 0.98)',
            borderTop: '1px solid rgba(107,58,42,0.35)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.22)',
            padding: '8px 0 16px 0',
            display: 'flex',
            flexDirection: 'column',
          }}
          className="ct-nav-mobile-menu"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: isActive ? '#FDF6EC' : 'rgba(253,246,236,0.78)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontFamily: 'var(--font-inter)',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '14px 32px',
                  borderLeft: isActive ? '3px solid #6B3A2A' : '3px solid transparent',
                  display: 'block',
                  transition: 'background 0.15s',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .ct-nav-desktop { display: flex !important; }
          .ct-nav-hamburger { display: none !important; }
          .ct-nav-mobile-menu { display: none !important; }
        }
        @media (max-width: 767px) {
          .ct-nav-desktop { display: none !important; }
          .ct-nav-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
