import fs from 'fs'
import path from 'path'

const catalogPath = path.join(process.cwd(), 'content', 'catalog.ts')
const imagesDir = path.join(process.cwd(), 'public', 'products')
const outputPath = path.join(process.cwd(), 'missing_images.csv')

async function run() {
  const catalogContent = fs.readFileSync(catalogPath, 'utf-8')
  const productRegex = /\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)'/g
  
  const products = []
  let match
  while ((match = productRegex.exec(catalogContent)) !== null) {
    products.push({ slug: match[1], name: match[2] })
  }

  const existingExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.avif']
  const missingProducts = []

  for (const { slug, name } of products) {
    const hasRealImage = existingExtensions.some(ext => 
      fs.existsSync(path.join(imagesDir, `${slug}${ext}`))
    )
    
    if (!hasRealImage) {
      missingProducts.push({ slug, name })
    }
  }

  if (missingProducts.length > 0) {
    let csvContent = 'Slug,Name\n'
    for (const p of missingProducts) {
      csvContent += `"${p.slug}","${p.name}"\n`
    }
    
    fs.writeFileSync(outputPath, csvContent)
    console.log(`Report generated! Found ${missingProducts.length} products without real images.`)
    console.log(`Check the file at: ${outputPath}`)
  } else {
    console.log('All products have real images!')
  }
}

run().catch(console.error)
