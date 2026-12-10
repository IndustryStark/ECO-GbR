import * as fs from 'fs'
import * as path from 'path'
import https from 'https'
// We will use duckduckgo-images-api or similar, but since we want to avoid 
// complex puppeteer setups, let's use the googlethis library.
// For now, let's use a simple fetch to a reliable API or duckduckgo directly.
import google from 'googlethis'

const catalogPath = path.join(process.cwd(), 'content', 'catalog.ts')
const imagesDir = path.join(process.cwd(), 'public', 'products')

async function downloadImage(url: string, dest: string): Promise<boolean> {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        resolve(false)
        return
      }
      
      const file = fs.createWriteStream(dest)
      res.pipe(file)
      file.on('finish', () => {
        file.close()
        resolve(true)
      })
    }).on('error', () => {
      resolve(false)
    })
  })
}

async function fetchImages() {
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true })
  }

  const catalogContent = fs.readFileSync(catalogPath, 'utf-8')
  
  // Extract products array using a simple regex since it's just TS code
  const slugRegex = /slug:\s*'([^']+)'/g
  const nameRegex = /name:\s*'([^']+)'/g
  
  const slugs: string[] = []
  let match
  while ((match = slugRegex.exec(catalogContent)) !== null) {
    if (match[1]) slugs.push(match[1])
  }
  
  const names: string[] = []
  while ((match = nameRegex.exec(catalogContent)) !== null) {
    if (match[1]) names.push(match[1])
  }
  
  console.log(`Found ${slugs.length} products to fetch images for.`)
  
  // Limit to avoid taking hours or getting blocked
  const limit = Math.min(slugs.length, 340) 
  
  for (let i = 0; i < limit; i++) {
    const slug = slugs[i]
    const name = names[i]
    
    // Check if we already have an image
    const existingExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.avif']
    const hasImage = existingExtensions.some(ext => fs.existsSync(path.join(imagesDir, `${slug}${ext}`)))
    
    if (hasImage) {
      console.log(`[${i+1}/${limit}] Image already exists for ${slug}`)
      continue
    }
    
    console.log(`[${i+1}/${limit}] Searching for: ${name}...`)
    try {
      // Search Google Images
      const images = await google.image(name + " produkt", { safe: false })
      if (images && images.length > 0) {
        // Find first valid URL
        let downloaded = false
        for (let j = 0; j < Math.min(images.length, 3); j++) {
          const imgUrl = images[j].url
          if (imgUrl.startsWith('https://')) {
            const destPath = path.join(imagesDir, `${slug}.jpg`)
            const success = await downloadImage(imgUrl, destPath)
            if (success) {
              console.log(`  -> Downloaded ${imgUrl}`)
              downloaded = true
              break
            }
          }
        }
        if (!downloaded) {
          console.log(`  -> Failed to download any images for ${slug}`)
        }
      } else {
        console.log(`  -> No images found for ${slug}`)
      }
    } catch (e) {
      console.log(`  -> Error searching for ${slug}: ${e instanceof Error ? e.message : e}`)
    }
    
    // Delay to prevent rate limiting
    await new Promise(r => setTimeout(r, 1500))
  }
  
  console.log("Done fetching images.")
}

fetchImages().catch(console.error)
