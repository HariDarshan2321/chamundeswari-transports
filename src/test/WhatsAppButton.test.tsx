import { render, screen } from '@testing-library/react'
import WhatsAppButton from '@/components/WhatsAppButton'

describe('WhatsAppButton', () => {
  it('renders a link with the correct wa.me href', () => {
    render(<WhatsAppButton />)
    const link = screen.getByRole('link', { name: /chat on whatsapp/i })
    expect(link).toHaveAttribute('href', 'https://wa.me/919945575932')
  })

  it('has aria-label "Chat on WhatsApp"', () => {
    render(<WhatsAppButton />)
    const link = screen.getByRole('link', { name: /chat on whatsapp/i })
    expect(link).toHaveAttribute('aria-label', 'Chat on WhatsApp')
  })

  it('opens in a new tab via target="_blank"', () => {
    render(<WhatsAppButton />)
    const link = screen.getByRole('link', { name: /chat on whatsapp/i })
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('has rel="noopener noreferrer"', () => {
    render(<WhatsAppButton />)
    const link = screen.getByRole('link', { name: /chat on whatsapp/i })
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
