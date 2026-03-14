import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import CoffeePriceDashboard from '@/components/CoffeePriceDashboard'

// The component imports data/coffee-prices.json at build time.
// We mock the module so tests are independent of the live JSON file
// while still exercising every rendering path (positive, negative, zero change).
vi.mock('../../data/coffee-prices.json', () => ({
  default: {
    lastUpdated: '2026-03-14',
    india: {
      arabicaPlantation: { price: 738, unit: '₹/kg', change: 2.5 },
      robusta: { price: 437, unit: '₹/kg', change: -1.3 },
    },
    international: {
      arabicaICE: { price: 3.42, unit: 'USD/lb', change: 0 },
      robustaLondon: { price: 5180, unit: 'USD/tonne', change: 0 },
    },
  },
}))

describe('CoffeePriceDashboard', () => {
  it('renders the "Coffee Market" heading', () => {
    render(<CoffeePriceDashboard />)
    expect(screen.getByText('Coffee Market')).toBeInTheDocument()
  })

  it('renders the India section header and row labels', () => {
    render(<CoffeePriceDashboard />)
    expect(screen.getByText('India (Coffee Board)')).toBeInTheDocument()
    expect(screen.getByText('Arabica Plantation')).toBeInTheDocument()
    expect(screen.getByText('Robusta Cherry')).toBeInTheDocument()
  })

  it('renders the International section header and row labels', () => {
    render(<CoffeePriceDashboard />)
    // The header <span> contains exactly "International (ICE / London)"
    expect(screen.getByText('International (ICE / London)')).toBeInTheDocument()
    expect(screen.getByText('Arabica (ICE NYC)')).toBeInTheDocument()
    expect(screen.getByText('Robusta (London)')).toBeInTheDocument()
  })

  it('renders ₹ price values for Indian coffees', () => {
    render(<CoffeePriceDashboard />)
    // price 738, unit ₹/kg → formatted as ₹738
    expect(screen.getByText('₹738')).toBeInTheDocument()
    // price 437 → ₹437
    expect(screen.getByText('₹437')).toBeInTheDocument()
  })

  it('renders $ price values for international coffees', () => {
    render(<CoffeePriceDashboard />)
    // price 3.42, unit USD/lb → "$3.42/lb"
    expect(screen.getByText('$3.42/lb')).toBeInTheDocument()
    // price 5180, unit USD/tonne → "$5,180/t"
    expect(screen.getByText('$5,180/t')).toBeInTheDocument()
  })

  it('renders the "Updated:" label with a date', () => {
    const { container } = render(<CoffeePriceDashboard />)
    // The header <span> renders "Updated: " and "14 Mar 2026" as two adjacent text nodes.
    // Find the tightest leaf <span> whose combined textContent matches.
    const spans = Array.from(container.querySelectorAll('span'))
    const updatedSpan = spans.find(
      (s) => s.textContent?.includes('Updated:') && s.textContent?.includes('14 Mar 2026')
    )
    expect(updatedSpan).toBeDefined()
    expect(updatedSpan).toBeInTheDocument()
  })

  it('renders the disclaimer text', () => {
    render(<CoffeePriceDashboard />)
    expect(
      screen.getByText(/Prices indicative/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Coffee Board of India/i)
    ).toBeInTheDocument()
  })

  describe('change indicators', () => {
    it('shows a positive badge (e.g. "+2.5%") for positive change', () => {
      render(<CoffeePriceDashboard />)
      // arabicaPlantation has change: 2.5
      expect(screen.getByText('+2.5%')).toBeInTheDocument()
    })

    it('positive badge has green background color', () => {
      render(<CoffeePriceDashboard />)
      const badge = screen.getByText('+2.5%')
      expect(badge).toHaveStyle({ backgroundColor: '#15803d' })
    })

    it('shows a negative badge (e.g. "-1.3%") for negative change', () => {
      render(<CoffeePriceDashboard />)
      // robusta has change: -1.3
      expect(screen.getByText('-1.3%')).toBeInTheDocument()
    })

    it('negative badge has red background color', () => {
      render(<CoffeePriceDashboard />)
      const badge = screen.getByText('-1.3%')
      expect(badge).toHaveStyle({ backgroundColor: '#dc2626' })
    })

    it('shows "0.0%" badge for zero change', () => {
      render(<CoffeePriceDashboard />)
      // arabicaICE and robustaLondon both have change: 0 → "0.0%"
      const zeroBadges = screen.getAllByText('0.0%')
      expect(zeroBadges.length).toBeGreaterThanOrEqual(1)
    })

    it('zero-change badge has gray background color', () => {
      render(<CoffeePriceDashboard />)
      const zeroBadge = screen.getAllByText('0.0%')[0]
      expect(zeroBadge).toHaveStyle({ backgroundColor: '#9ca3af' })
    })
  })
})
