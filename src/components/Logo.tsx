import React from 'react'

interface LogoProps {
  /** 'light' = cream text (for dark navbar/hero), 'dark' = green text (for light bg) */
  variant?: 'light' | 'dark'
  size?: number
}

/**
 * Trishul mark — three upward prongs (center tallest, side prongs curve outward),
 * staff + crossbar below, coffee branches with red cherries at base.
 */
export const LogoMark = ({ size = 44 }: { size?: number }) => (
  <svg
    viewBox="0 0 64 64"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Dark green circle background */}
    <circle cx="32" cy="32" r="31" fill="#1B4332" />

    {/* ── Staff (handle) ── */}
    <line x1="32" y1="40" x2="32" y2="55" stroke="#FDF6EC" strokeWidth="3.5" strokeLinecap="round" />

    {/* ── Horizontal connector where prongs branch off staff ── */}
    <line x1="22" y1="40" x2="42" y2="40" stroke="#FDF6EC" strokeWidth="2.5" strokeLinecap="round" />

    {/* ── Center prong — straight up, tallest ── */}
    <path
      d="M32 40 L32 11"
      stroke="#FDF6EC" strokeWidth="3" strokeLinecap="butt"
    />
    {/* Center prong spear tip */}
    <polygon points="32,7 28.5,14 35.5,14" fill="#FDF6EC" />

    {/* ── Left prong — curves up and outward to the left ── */}
    <path
      d="M22 40 C21 34 18 26 14 17"
      fill="none" stroke="#FDF6EC" strokeWidth="2.5" strokeLinecap="butt"
    />
    {/* Left prong spear tip */}
    <polygon points="14,13 10.5,19.5 17.5,18.5" fill="#FDF6EC" />

    {/* ── Right prong — curves up and outward to the right ── */}
    <path
      d="M42 40 C43 34 46 26 50 17"
      fill="none" stroke="#FDF6EC" strokeWidth="2.5" strokeLinecap="butt"
    />
    {/* Right prong spear tip */}
    <polygon points="50,13 53.5,19.5 46.5,18.5" fill="#FDF6EC" />

    {/* ── Gold ring at prong-staff junction ── */}
    <circle cx="32" cy="40" r="2.5" fill="none" stroke="#c8a85a" strokeWidth="1.5" />

    {/* ── Coffee branches from lower staff ── */}
    <path d="M30 49 C25 48 20 49 17 52" fill="none" stroke="#c8a85a" strokeWidth="2" strokeLinecap="round" />
    <circle cx="17" cy="52" r="3.8" fill="#c0392b" />

    <path d="M34 49 C39 48 44 49 47 52" fill="none" stroke="#c8a85a" strokeWidth="2" strokeLinecap="round" />
    <circle cx="47" cy="52" r="3.8" fill="#c0392b" />
  </svg>
)

export const Logo = ({ variant = 'light', size = 44 }: LogoProps) => {
  const primary = variant === 'light' ? '#FDF6EC' : '#1B4332'
  const secondary = variant === 'light' ? '#c8a85a' : '#6B3A2A'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <LogoMark size={size} />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{
          fontFamily: 'var(--font-playfair), Georgia, serif',
          fontWeight: 700,
          fontSize: '15px',
          color: primary,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          Chamundeswari
        </span>
        <span style={{
          fontFamily: 'var(--font-playfair), Georgia, serif',
          fontWeight: 700,
          fontSize: '15px',
          color: primary,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginTop: '1px',
        }}>
          Transports
        </span>
        <span style={{
          fontFamily: 'var(--font-inter), system-ui, sans-serif',
          fontSize: '10px',
          color: secondary,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          marginTop: '4px',
        }}>
          Virajpet · Coorg
        </span>
      </div>
    </div>
  )
}

export default Logo
