// Usage: GOOGLE_PLACES_API_KEY=xxx npm run fetch-photos
// Fetches photos from Google Places for "Chamundeswari Transports, Virajpet"
// Saves to public/images/gallery/

import https from 'https'
import fs from 'fs'
import path from 'path'
import { IncomingMessage } from 'http'

const API_KEY = process.env.GOOGLE_PLACES_API_KEY
if (!API_KEY) {
  console.log('GOOGLE_PLACES_API_KEY not set — skipping photo download')
  process.exit(0)
}

const GALLERY_DIR = path.join(process.cwd(), 'public', 'images', 'gallery')
const MAX_PHOTOS = 5

function httpsGet(url: string): Promise<{ statusCode: number; headers: Record<string, string | string[] | undefined>; body: string }> {
  return new Promise((resolve, reject) => {
    https.get(url, (res: IncomingMessage) => {
      let body = ''
      res.on('data', (chunk: Buffer) => (body += chunk.toString()))
      res.on('end', () =>
        resolve({
          statusCode: res.statusCode ?? 0,
          headers: res.headers as Record<string, string | string[] | undefined>,
          body,
        })
      )
      res.on('error', reject)
    }).on('error', reject)
  })
}

function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest)

    function follow(targetUrl: string) {
      https.get(targetUrl, (res: IncomingMessage) => {
        if (
          res.statusCode !== undefined &&
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          // Follow redirect
          follow(res.headers.location as string)
          return
        }
        res.pipe(file)
        file.on('finish', () => file.close(() => resolve()))
        file.on('error', (err) => {
          fs.unlink(dest, () => {})
          reject(err)
        })
      }).on('error', (err) => {
        fs.unlink(dest, () => {})
        reject(err)
      })
    }

    follow(url)
  })
}

async function main() {
  // Ensure gallery directory exists
  fs.mkdirSync(GALLERY_DIR, { recursive: true })

  // Step 1: Find place ID
  console.log('Searching for place: Chamundeswari Transports Virajpet...')
  const findUrl =
    `https://maps.googleapis.com/maps/api/place/findplacefromtext/json` +
    `?input=Chamundeswari+Transports+Virajpet` +
    `&inputtype=textquery` +
    `&fields=place_id` +
    `&key=${API_KEY}`

  const findRes = await httpsGet(findUrl)
  if (findRes.statusCode !== 200) {
    throw new Error(`Place search failed with status ${findRes.statusCode}`)
  }

  const findData = JSON.parse(findRes.body)
  if (
    findData.status !== 'OK' ||
    !findData.candidates ||
    findData.candidates.length === 0
  ) {
    console.log(`Place not found (status: ${findData.status}). No photos downloaded.`)
    return
  }

  const placeId: string = findData.candidates[0].place_id
  console.log(`Found place ID: ${placeId}`)

  // Step 2: Get photo references
  const detailsUrl =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${placeId}` +
    `&fields=photos` +
    `&key=${API_KEY}`

  const detailsRes = await httpsGet(detailsUrl)
  if (detailsRes.statusCode !== 200) {
    throw new Error(`Place details failed with status ${detailsRes.statusCode}`)
  }

  const detailsData = JSON.parse(detailsRes.body)
  if (
    detailsData.status !== 'OK' ||
    !detailsData.result?.photos ||
    detailsData.result.photos.length === 0
  ) {
    console.log('No photos found for this place.')
    return
  }

  const photos: Array<{ photo_reference: string }> = detailsData.result.photos.slice(
    0,
    MAX_PHOTOS
  )
  console.log(`Found ${photos.length} photo(s). Downloading...`)

  // Step 3: Download each photo
  let downloaded = 0
  for (let i = 0; i < photos.length; i++) {
    const photoRef = photos[i].photo_reference
    const photoUrl =
      `https://maps.googleapis.com/maps/api/place/photo` +
      `?maxwidth=1200` +
      `&photo_reference=${photoRef}` +
      `&key=${API_KEY}`

    const dest = path.join(GALLERY_DIR, `google-photo-${i + 1}.jpg`)
    console.log(`Downloading photo ${i + 1}/${photos.length}...`)

    try {
      await downloadFile(photoUrl, dest)
      downloaded++
      console.log(`  Saved: ${dest}`)
    } catch (err) {
      console.error(`  Failed to download photo ${i + 1}:`, err)
    }
  }

  console.log(`\nDownloaded ${downloaded} photo(s) to ${GALLERY_DIR}`)
}

main().catch((err) => {
  console.error('Error:', err)
  process.exit(1)
})
