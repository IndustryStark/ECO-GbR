import fs from 'fs'
import path from 'path'
import puppeteer from 'puppeteer-extra'
import StealthPlugin from 'puppeteer-extra-plugin-stealth'
import https from 'https'
import http from 'http'

puppeteer.use(StealthPlugin())

const catalogPath = path.join(process.cwd(), 'content', 'catalog.ts')
const imagesDir = path.join(process.cwd(), 'public', 'products')

async function downloadImage(url, dest) {
  if (url.startsWith('//')) {
    url = 'https:' + url
  }
  
  if (url.startsWith('data:image/')) {
    const matches = url.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/)
    if (matches && matches.length === 3) {
      const buffer = Buffer.from(matches[2], 'base64')
      fs.writeFileSync(dest, buffer)
      return true
    }
    return false
  }

  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http
    client.get(url, (res) => {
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

async function run() {
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true })
  }

  const catalogContent = fs.readFileSync(catalogPath, 'utf-8')
  const productRegex = /\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)'/g
  
  const products = []
  let match
  while ((match = productRegex.exec(catalogContent)) !== null) {
    products.push({ slug: match[1], name: match[2] })
  }

  console.log(`Found ${products.length} products. Launching Chrome with Stealth Plugin...`)
  
  const browser = await puppeteer.launch({ 
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  })
  const page = await browser.newPage()
  
  await page.setViewport({ width: 1280, height: 800 })

  for (let i = 0; i < products.length; i++) {
    const { slug, name } = products[i]
    
    // Skip if image already exists and is not an SVG (since SVG is our placeholder)
    const existingExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.avif']
    const hasImage = existingExtensions.some(ext => fs.existsSync(path.join(imagesDir, `${slug}${ext}`)))
    if (hasImage) {
      console.log(`[${i+1}/${products.length}] Image exists for ${slug}`)
      continue
    }

    console.log(`[${i+1}/${products.length}] Scraping image for: ${name}...`)
    try {
      const query = encodeURIComponent(name + " wholesale product")
      await page.goto(`https://duckduckgo.com/?q=${query}&iax=images&ia=images`, { waitUntil: 'networkidle2', timeout: 15000 })
      
      const imageUrl = await page.evaluate(() => {
        const imgs = document.querySelectorAll('img')
        for (let img of imgs) {
          if (img.src && (img.src.includes('external-content') || img.src.includes('bing.net'))) {
            return img.src
          }
        }
        return null
      })

      if (imageUrl) {
        const destPath = path.join(imagesDir, `${slug}.jpg`)
        const success = await downloadImage(imageUrl, destPath)
        
        if (success) {
          console.log(`  -> Successfully downloaded image for ${slug}`)
          const svgPath = path.join(imagesDir, `${slug}.svg`)
          if (fs.existsSync(svgPath)) fs.unlinkSync(svgPath)
        } else {
          console.log(`  -> Failed to download the image URL for ${slug}`)
        }
      } else {
        console.log(`  -> No image found for ${slug} on page.`)
      }
    } catch (e) {
      console.log(`  -> Error scraping ${slug}: ${e.message}`)
    }
    
    await new Promise(r => setTimeout(r, 1000))
  }

  await browser.close()
  console.log("Done! Chrome closed.")
}

run().catch(console.error)
