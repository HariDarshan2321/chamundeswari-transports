/**
 * Tests for the pure logic in scripts/fetch-coffee-prices.ts.
 *
 * The script does not export its helpers, so the calcChange formula is
 * verified inline. The data shape tests import the static JSON file.
 */

import priceData from '../../data/coffee-prices.json'

// ─── calcChange logic ─────────────────────────────────────────────────────────
//
// Source (scripts/fetch-coffee-prices.ts):
//   function calcChange(oldPrice: number, newPrice: number): number {
//     if (oldPrice === 0) return 0
//     return parseFloat((((newPrice - oldPrice) / oldPrice) * 100).toFixed(1))
//   }

function calcChange(oldPrice: number, newPrice: number): number {
  if (oldPrice === 0) return 0
  return parseFloat((((newPrice - oldPrice) / oldPrice) * 100).toFixed(1))
}

describe('price change calculation', () => {
  it('calculates positive change correctly', () => {
    const oldPrice = 700
    const newPrice = 714
    const change = calcChange(oldPrice, newPrice)
    expect(change).toBe(2.0)
  })

  it('calculates negative change correctly', () => {
    const oldPrice = 700
    const newPrice = 693
    const change = calcChange(oldPrice, newPrice)
    expect(change).toBe(-1.0)
  })

  it('returns 0 when price is unchanged', () => {
    const oldPrice = 700
    const newPrice = 700
    const change = calcChange(oldPrice, newPrice)
    expect(change).toBe(0.0)
  })

  it('handles zero old price gracefully by returning 0', () => {
    const oldPrice = 0
    const newPrice = 100
    const change = calcChange(oldPrice, newPrice)
    expect(change).toBe(0)
  })

  it('rounds to one decimal place', () => {
    // 738.5 → 745: (6.5 / 738.5) * 100 = 0.8800...  → 0.9
    const change = calcChange(738.5, 745)
    expect(change).toBe(0.9)
  })

  it('calculates large positive change correctly', () => {
    const change = calcChange(100, 150)
    expect(change).toBe(50.0)
  })

  it('calculates large negative change correctly', () => {
    const change = calcChange(200, 100)
    expect(change).toBe(-50.0)
  })
})

// ─── coffee-prices.json structure ────────────────────────────────────────────

describe('coffee-prices.json structure', () => {
  it('has required top-level keys', () => {
    expect(priceData).toHaveProperty('lastUpdated')
    expect(priceData).toHaveProperty('india')
    expect(priceData).toHaveProperty('international')
  })

  it('india section has arabicaPlantation and robusta entries', () => {
    expect(priceData.india).toHaveProperty('arabicaPlantation')
    expect(priceData.india).toHaveProperty('robusta')
  })

  it('india arabicaPlantation has price, unit, and change fields', () => {
    const entry = priceData.india.arabicaPlantation
    expect(typeof entry.price).toBe('number')
    expect(typeof entry.unit).toBe('string')
    expect(typeof entry.change).toBe('number')
  })

  it('india robusta has price, unit, and change fields', () => {
    const entry = priceData.india.robusta
    expect(typeof entry.price).toBe('number')
    expect(typeof entry.unit).toBe('string')
    expect(typeof entry.change).toBe('number')
  })

  it('international section has arabicaICE and robustaLondon entries', () => {
    expect(priceData.international).toHaveProperty('arabicaICE')
    expect(priceData.international).toHaveProperty('robustaLondon')
  })

  it('international arabicaICE has price, unit, and change fields', () => {
    const entry = priceData.international.arabicaICE
    expect(typeof entry.price).toBe('number')
    expect(typeof entry.unit).toBe('string')
    expect(typeof entry.change).toBe('number')
  })

  it('international robustaLondon has price, unit, and change fields', () => {
    const entry = priceData.international.robustaLondon
    expect(typeof entry.price).toBe('number')
    expect(typeof entry.unit).toBe('string')
    expect(typeof entry.change).toBe('number')
  })

  it('lastUpdated is a valid ISO date string (YYYY-MM-DD)', () => {
    const { lastUpdated } = priceData
    expect(typeof lastUpdated).toBe('string')
    expect(lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    const parsed = new Date(lastUpdated)
    expect(isNaN(parsed.getTime())).toBe(false)
  })

  it('india prices are positive numbers', () => {
    expect(priceData.india.arabicaPlantation.price).toBeGreaterThan(0)
    expect(priceData.india.robusta.price).toBeGreaterThan(0)
  })

  it('international prices are positive numbers', () => {
    expect(priceData.international.arabicaICE.price).toBeGreaterThan(0)
    expect(priceData.international.robustaLondon.price).toBeGreaterThan(0)
  })

  it('india units are ₹/kg', () => {
    expect(priceData.india.arabicaPlantation.unit).toBe('₹/kg')
    expect(priceData.india.robusta.unit).toBe('₹/kg')
  })

  it('international units match expected commodities', () => {
    expect(priceData.international.arabicaICE.unit).toBe('USD/lb')
    expect(priceData.international.robustaLondon.unit).toBe('USD/tonne')
  })
})
