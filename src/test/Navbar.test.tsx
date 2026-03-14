import React from 'react'
import { render, screen } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/'),
}))

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string
    children: React.ReactNode
    [key: string]: unknown
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

const mockedUsePathname = usePathname as ReturnType<typeof vi.fn>

describe('Navbar', () => {
  beforeEach(() => {
    mockedUsePathname.mockReturnValue('/')
  })

  it('renders brand name CHAMUNDESWARI and TRANSPORTS', () => {
    render(<Navbar />)
    expect(screen.getByText('CHAMUNDESWARI')).toBeInTheDocument()
    expect(screen.getByText('TRANSPORTS')).toBeInTheDocument()
  })

  it('renders Virajpet · Coorg subtext', () => {
    render(<Navbar />)
    expect(screen.getByText('Virajpet · Coorg')).toBeInTheDocument()
  })

  it('renders all nav links with correct hrefs', () => {
    render(<Navbar />)

    const homeLinks = screen.getAllByRole('link', { name: /home/i })
    // There may be both desktop and mobile instances; at least one should exist
    expect(homeLinks.length).toBeGreaterThan(0)
    expect(homeLinks[0]).toHaveAttribute('href', '/')

    const servicesLinks = screen.getAllByRole('link', { name: /services/i })
    expect(servicesLinks.length).toBeGreaterThan(0)
    expect(servicesLinks[0]).toHaveAttribute('href', '/services')

    const aboutLinks = screen.getAllByRole('link', { name: /about/i })
    expect(aboutLinks.length).toBeGreaterThan(0)
    expect(aboutLinks[0]).toHaveAttribute('href', '/about')

    const contactLinks = screen.getAllByRole('link', { name: /contact/i })
    expect(contactLinks.length).toBeGreaterThan(0)
    expect(contactLinks[0]).toHaveAttribute('href', '/contact')
  })

  it('logo/brand section links to home (/)', () => {
    render(<Navbar />)
    // The logo wraps CHAMUNDESWARI inside a link — find by containing text
    const brandLink = screen.getByText('CHAMUNDESWARI').closest('a')
    expect(brandLink).toHaveAttribute('href', '/')
  })

  it('Home link has active styling when pathname is /', () => {
    mockedUsePathname.mockReturnValue('/')
    render(<Navbar />)

    // The active link is styled with borderBottom: '2px solid #6B3A2A'.
    // jsdom normalizes hex colors to rgb, so we check borderBottomColor and
    // borderBottomStyle individually.
    const homeLinks = screen.getAllByRole('link', { name: /^home$/i })
    const activeHomeLink = homeLinks.find((el) => {
      const s = (el as HTMLAnchorElement).style
      return s.borderBottomStyle === 'solid' && s.borderBottomColor === 'rgb(107, 58, 42)'
    })
    expect(activeHomeLink).toBeDefined()
  })

  it('Services link has active styling when pathname is /services', () => {
    mockedUsePathname.mockReturnValue('/services')
    render(<Navbar />)

    const servicesLinks = screen.getAllByRole('link', { name: /^services$/i })
    const activeServicesLink = servicesLinks.find((el) => {
      const s = (el as HTMLAnchorElement).style
      return s.borderBottomStyle === 'solid' && s.borderBottomColor === 'rgb(107, 58, 42)'
    })
    expect(activeServicesLink).toBeDefined()

    // Home link should NOT be active
    const homeLinks = screen.getAllByRole('link', { name: /^home$/i })
    const activeHomeLink = homeLinks.find((el) => {
      const s = (el as HTMLAnchorElement).style
      return s.borderBottomStyle === 'solid' && s.borderBottomColor === 'rgb(107, 58, 42)'
    })
    expect(activeHomeLink).toBeUndefined()
  })
})
