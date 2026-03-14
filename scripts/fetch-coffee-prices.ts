/**
 * fetch-coffee-prices.ts
 *
 * Run at build time to refresh data/coffee-prices.json.
 * Usage: tsx scripts/fetch-coffee-prices.ts
 *
 * Steps:
 *  1. Try to scrape Coffee Board India for domestic prices.
 *  2. Try Commodities API for international prices if COMMODITIES_API_KEY is set.
 *  3. On any failure keep existing values; always update lastUpdated timestamp.
 */

import * as https from 'https'
import * as fs from 'fs'
import * as path from 'path'

// ─── Types ────────────────────────────────────────────────────────────────────

interface PriceEntry {
  price: number
  unit: string
  change: number
}

interface PriceData {
  lastUpdated: string
  india: {
    arabicaPlantation: PriceEntry
    robusta: PriceEntry
  }
  international: {
    arabicaICE: PriceEntry
    robustaLondon: PriceEntry
  }
}

// ─── Paths ────────────────────────────────────────────────────────────────────

const DATA_FILE = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '../data/coffee-prices.json'
)

// ─── Helpers ──────────────────────────────────────────────────────────────────

function readExisting(): PriceData {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8')
  return JSON.parse(raw) as PriceData
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

function calcChange(oldPrice: number, newPrice: number): number {
  if (oldPrice === 0) return 0
  return parseFloat((((newPrice - oldPrice) / oldPrice) * 100).toFixed(1))
}

/** Simple HTTPS GET — returns the response body as a string. */
function httpsGet(url: string, timeoutMs = 10_000): Promise<string> {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { timeout: timeoutMs }, (res) => {
      let body = ''
      res.on('data', (chunk: Buffer) => (body += chunk.toString()))
      res.on('end', () => {
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
          resolve(body)
        } else {
          reject(new Error(`HTTP ${res.statusCode} for ${url}`))
        }
      })
    })
    req.on('error', reject)
    req.on('timeout', () => {
      req.destroy()
      reject(new Error(`Timeout fetching ${url}`))
    })
  })
}

// ─── Scrape Coffee Board India ────────────────────────────────────────────────

/**
 * Attempts to parse Arabica and Robusta ₹/kg prices from the Coffee Board
 * India market info page HTML.
 *
 * The page renders a table like:
 *   ... Arabica Plantation A ... 738.50 ...
 *   ... Robusta Cherry AB  ... 437.50 ...
 *
 * Returns null for each price that cannot be parsed.
 */
function parseCoffeeBoardHTML(html: string): {
  arabica: number | null
  robusta: number | null
} {
  // Look for numeric values near "Arabica" and "Robusta" keywords.
  // Prices typically appear as 3–4 digit numbers with optional decimals.
  const arabicaMatch = html.match(
    /Arabica[^<]{0,80}?(\d{3,4}(?:\.\d{1,2})?)/i
  )
  const robustaMatch = html.match(
    /Robusta[^<]{0,80}?(\d{3,4}(?:\.\d{1,2})?)/i
  )

  return {
    arabica: arabicaMatch ? parseFloat(arabicaMatch[1]) : null,
    robusta: robustaMatch ? parseFloat(robustaMatch[1]) : null,
  }
}

async function scrapeIndiaPrices(): Promise<{
  arabica: number | null
  robusta: number | null
}> {
  const url = 'https://coffeeboard.gov.in/Market_Info.aspx'
  const html = await httpsGet(url)
  return parseCoffeeBoardHTML(html)
}

// ─── Fallback domestic prices ─────────────────────────────────────────────────

const FALLBACK_INDIA = {
  arabicaPlantation: 738.5,
  robusta: 437.5,
}

// ─── Commodities API (optional) ───────────────────────────────────────────────

/**
 * Fetches Arabica (ICE) and Robusta (London) prices via Commodities-API.com.
 * Only runs when COMMODITIES_API_KEY is set in the environment.
 * Returns null values if the key is absent or the request fails.
 */
async function fetchInternationalPrices(): Promise<{
  arabicaICE: number | null
  robustaLondon: number | null
}> {
  const apiKey = process.env.COMMODITIES_API_KEY
  if (!apiKey) {
    return { arabicaICE: null, robustaLondon: null }
  }

  // Commodities-API symbols: COFFEE (Arabica), ROBUSTA (Robusta)
  const url = `https://commodities-api.com/api/latest?access_key=${apiKey}&symbols=COFFEE,ROBUSTA&base=USD`
  const body = await httpsGet(url)
  const json = JSON.parse(body) as {
    success: boolean
    data?: { rates?: Record<string, number> }
  }

  if (!json.success || !json.data?.rates) {
    return { arabicaICE: null, robustaLondon: null }
  }

  // Rates are expressed as units per USD; invert to get USD/unit.
  const arabicaRate = json.data.rates['COFFEE']
  const robustaRate = json.data.rates['ROBUSTA']

  return {
    // COFFEE: USD/lb  (rate = lb per USD → invert)
    arabicaICE: arabicaRate ? parseFloat((1 / arabicaRate).toFixed(4)) : null,
    // ROBUSTA: USD/tonne approximation
    robustaLondon: robustaRate
      ? parseFloat((1000 / robustaRate).toFixed(0))
      : null,
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const existing = readExisting()

  // ── India prices ──────────────────────────────────────────────────────────
  let newArabicaIN = existing.india.arabicaPlantation.price
  let newRobustaIN = existing.india.robusta.price

  try {
    console.log('Fetching Coffee Board India prices…')
    const scraped = await scrapeIndiaPrices()

    if (scraped.arabica !== null && scraped.arabica > 100) {
      newArabicaIN = scraped.arabica
      console.log(`  Arabica scraped: ₹${newArabicaIN}/kg`)
    } else {
      console.log('  Arabica: scrape returned no data, keeping existing price.')
      // keep newArabicaIN = existing price → change will be 0 (correct: unknown)
    }

    if (scraped.robusta !== null && scraped.robusta > 100) {
      newRobustaIN = scraped.robusta
      console.log(`  Robusta scraped: ₹${newRobustaIN}/kg`)
    } else {
      console.log('  Robusta: scrape returned no data, keeping existing price.')
      // keep newRobustaIN = existing price → change will be 0 (correct: unknown)
    }
  } catch (err) {
    console.warn('  Coffee Board scrape failed:', (err as Error).message)
    console.log('  Keeping existing India prices.')
  }

  // ── International prices ──────────────────────────────────────────────────
  let newArabicaICE = existing.international.arabicaICE.price
  let newRobustaLondon = existing.international.robustaLondon.price

  try {
    console.log('Fetching international commodity prices…')
    const intl = await fetchInternationalPrices()

    if (intl.arabicaICE !== null) {
      newArabicaICE = intl.arabicaICE
      console.log(`  Arabica ICE: $${newArabicaICE}/lb`)
    } else {
      console.log('  Arabica ICE: no API key or data, keeping existing.')
    }

    if (intl.robustaLondon !== null) {
      newRobustaLondon = intl.robustaLondon
      console.log(`  Robusta London: $${newRobustaLondon}/tonne`)
    } else {
      console.log('  Robusta London: no API key or data, keeping existing.')
    }
  } catch (err) {
    console.warn('  International price fetch failed:', (err as Error).message)
    console.log('  Keeping existing international prices.')
  }

  // ── Build updated JSON ────────────────────────────────────────────────────
  const updated: PriceData = {
    lastUpdated: todayISO(),
    india: {
      arabicaPlantation: {
        price: newArabicaIN,
        unit: '₹/kg',
        change: calcChange(existing.india.arabicaPlantation.price, newArabicaIN),
      },
      robusta: {
        price: newRobustaIN,
        unit: '₹/kg',
        change: calcChange(existing.india.robusta.price, newRobustaIN),
      },
    },
    international: {
      arabicaICE: {
        price: newArabicaICE,
        unit: 'USD/lb',
        change: calcChange(
          existing.international.arabicaICE.price,
          newArabicaICE
        ),
      },
      robustaLondon: {
        price: newRobustaLondon,
        unit: 'USD/tonne',
        change: calcChange(
          existing.international.robustaLondon.price,
          newRobustaLondon
        ),
      },
    },
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(updated, null, 2) + '\n', 'utf-8')
  console.log(`\ndata/coffee-prices.json updated (${updated.lastUpdated}).`)
}

main().catch((err) => {
  console.error('fetch-coffee-prices failed:', err)
  process.exit(1)
})
