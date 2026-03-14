import React from 'react'

interface LogoProps {
  /** 'light' = cream text (for dark navbar/hero), 'dark' = green text (for light bg) */
  variant?: 'light' | 'dark'
  size?: number
}

export const LogoMark = ({ size = 44 }: { size?: number }) => (
  <svg
    viewBox="0 0 64 64"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="31" fill="#1B4332"/>
    {/* Trishul center prong */}
    <line x1="32" y1="10" x2="32" y2="44" stroke="#FDF6EC" strokeWidth="3.5" strokeLinecap="round"/>
    {/* Left prong arc */}
    <path d="M22 28 C22 20 27 12 32 10" fill="none" stroke="#FDF6EC" strokeWidth="3" strokeLinecap="round"/>
    <line x1="22" y1="20" x2="22" y2="28" stroke="#FDF6EC" strokeWidth="3" strokeLinecap="round"/>
    {/* Right prong arc */}
    <path d="M42 28 C42 20 37 12 32 10" fill="none" stroke="#FDF6EC" strokeWidth="3" strokeLinecap="round"/>
    <line x1="42" y1="20" x2="42" y2="28" stroke="#FDF6EC" strokeWidth="3" strokeLinecap="round"/>
    {/* Crossbar */}
    <line x1="27" y1="46" x2="37" y2="46" stroke="#FDF6EC" strokeWidth="3" strokeLinecap="round"/>
    {/* Coffee branches */}
    <path d="M30 49 C26 48 22 49 20 52" fill="none" stroke="#c8a85a" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="20" cy="52" r="4" fill="#c0392b"/>
    <path d="M34 49 C38 48 42 49 44 52" fill="none" stroke="#c8a85a" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="44" cy="52" r="4" fill="#c0392b"/>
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
