import fs from 'fs'
import path from 'path'
import Image from 'next/image'

function getAltText(filename: string): string {
  const nameWithoutExt = filename.replace(/\.[^.]+$/, '')
  return nameWithoutExt.replace(/[-_]/g, ' ')
}

export default function PhotoGallery() {
  const galleryDir = path.join(process.cwd(), 'public', 'images', 'gallery')

  let images: string[] = []
  try {
    const files = fs.readdirSync(galleryDir)
    images = files.filter((f) =>
      /\.(jpg|jpeg|png|webp)$/i.test(f)
    )
  } catch {
    // Directory doesn't exist or is unreadable — show placeholder
  }

  return (
    <section id="gallery" className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#1B4332' }}>
          Our Fleet &amp; Operations
        </h2>

        {images.length === 0 ? (
          <p className="text-center text-gray-500 italic py-12">
            Photos coming soon — follow us for updates
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((filename) => (
              <div key={filename} className="overflow-hidden rounded-lg shadow-md">
                <Image
                  src={`/images/gallery/${filename}`}
                  alt={getAltText(filename)}
                  width={400}
                  height={300}
                  className="object-cover w-full h-48"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
