import React from 'react'

const TrishulIcon = () => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
  >
    {/* Center prong */}
    <path
      d="M20 8 L20 26"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Left prong: curves up from left side to meet center at top */}
    <path
      d="M14 18 C14 14 17 10 20 8"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Right prong: curves up from right side to meet center at top */}
    <path
      d="M26 18 C26 14 23 10 20 8"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Left prong tip extension */}
    <path
      d="M14 12 L14 18"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Right prong tip extension */}
    <path
      d="M26 12 L26 18"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Staff below prongs */}
    <path
      d="M20 26 L20 36"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Crossbar */}
    <path
      d="M16 28 L24 28"
      stroke="#6B3A2A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Coffee branch — curving left from staff */}
    <path
      d="M18 31 C15 30 12 31 11 33"
      stroke="#1B4332"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Coffee cherry left (at end of branch) */}
    <circle cx="11" cy="33" r="2.5" fill="#1B4332" />

    {/* Coffee branch — curving right from staff */}
    <path
      d="M22 31 C25 30 28 31 29 33"
      stroke="#1B4332"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Coffee cherry right (at end of branch) */}
    <circle cx="29" cy="33" r="2.5" fill="#1B4332" />
  </svg>
)

export const LogoMark = () => <TrishulIcon />

export const Logo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '240px' }}>
    <TrishulIcon />
    <div>
      <div
        style={{
          fontWeight: 700,
          fontSize: '14px',
          color: '#1B4332',
          letterSpacing: '0.05em',
          lineHeight: 1.2,
        }}
      >
        CHAMUNDESWARI TRANSPORTS
      </div>
      <div
        style={{
          fontSize: '11px',
          color: '#6B3A2A',
          letterSpacing: '0.03em',
        }}
      >
        Virajpet · Coorg
      </div>
    </div>
  </div>
)

export default Logo
