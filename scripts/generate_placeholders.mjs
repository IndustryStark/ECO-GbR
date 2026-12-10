import * as fs from 'fs'
import * as path from 'path'

const catalogPath = path.join(process.cwd(), 'content', 'catalog.ts')
const imagesDir = path.join(process.cwd(), 'public', 'products')

function generateSVG(name, category) {
  // Generate a distinct gradient color based on category
  const colors = {
    'alu-schalen': ['#94a3b8', '#475569'],
    'becher': ['#fcd34d', '#f59e0b'],
    'folien': ['#cbd5e1', '#64748b'],
    'menue-boxen': ['#fca5a5', '#ef4444'],
    'pizzakarton': ['#fdba74', '#f97316'],
    'plastik-beutel': ['#86efac', '#22c55e'],
    'pop-teller': ['#d8b4fe', '#a855f7'],
    'salat-boxen': ['#6ee7b7', '#10b981'],
    'tragetaschen': ['#f9a8d4', '#ec4899'],
    'verpackungsbecher': ['#93c5fd', '#3b82f6'],
    
    'getraenke': ['#7dd3fc', '#0ea5e9'],
    'milchprodukte': ['#f1f5f9', '#94a3b8'],
    'kaese': ['#fef08a', '#eab308'],
    'konserven': ['#fda4af', '#e11d48'],
    'trockenware': ['#d6d3d1', '#78716c'],
    'tiefkuehlware': ['#a5b4fc', '#6366f1'],
    'fleischprodukte': ['#fca5a5', '#dc2626'],
  }
  
  const [color1, color2] = colors[category] || ['#e2e8f0', '#94a3b8']
  
  // Format name to wrap
  const maxLen = 15
  let lines = []
  let words = name.split(' ')
  let currentLine = ""
  for (let w of words) {
    if ((currentLine + w).length > maxLen) {
      if (currentLine) lines.push(currentLine.trim())
      currentLine = w + " "
    } else {
      currentLine += w + " "
    }
  }
  if (currentLine) lines.push(currentLine.trim())
  if (lines.length > 3) {
    lines = lines.slice(0, 3)
    lines[2] = lines[2] + "..."
  }

  const yStart = 200 - ((lines.length - 1) * 20)
  const textElements = lines.map((l, i) => `<text x="50%" y="${yStart + (i * 40)}" fill="white" font-size="28" font-family="system-ui, sans-serif" font-weight="bold" text-anchor="middle">${l}</text>`).join('\n')
  
  return `<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad)" rx="24" />
  ${textElements}
</svg>`
}

async function generatePlaceholders() {
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true })
  }

  const catalogContent = fs.readFileSync(catalogPath, 'utf-8')
  
  // Extract products array using a simple regex since it's just TS code
  const productRegex = /\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)',\s*categorySlug:\s*'([^']+)'/g
  
  let match
  let count = 0
  
  while ((match = productRegex.exec(catalogContent)) !== null) {
    const slug = match[1]
    const name = match[2]
    const category = match[3]
    
    const svgPath = path.join(imagesDir, `${slug}.svg`)
    
    // Always overwrite or generate SVG
    const svg = generateSVG(name, category)
    fs.writeFileSync(svgPath, svg)
    count++
  }
  
  console.log(`Generated ${count} SVG placeholders.`)
}

generatePlaceholders().catch(console.error)
