import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Logo, { LogoMark } from '@/components/Logo'

describe('Logo', () => {
  it('renders without crashing', () => {
    const { container } = render(<Logo />)
    expect(container.firstChild).not.toBeNull()
  })

  it('contains the company name text', () => {
    render(<Logo />)
    // Rendered as a single string in one div
    expect(screen.getByText('CHAMUNDESWARI TRANSPORTS')).toBeInTheDocument()
  })

  it('contains the subtext "Virajpet · Coorg"', () => {
    render(<Logo />)
    expect(screen.getByText('Virajpet · Coorg')).toBeInTheDocument()
  })

  it('contains an SVG element for the trishul icon', () => {
    const { container } = render(<Logo />)
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThanOrEqual(1)
  })
})

describe('LogoMark', () => {
  it('renders without crashing', () => {
    const { container } = render(<LogoMark />)
    expect(container.firstChild).not.toBeNull()
  })

  it('contains an SVG element', () => {
    const { container } = render(<LogoMark />)
    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })
})
