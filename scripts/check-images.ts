/**
 * Reports product-photo coverage.
 *
 *   pnpm images:check
 *
 * Photos are matched to articles by filename, so a typo means the image is
 * silently ignored. This makes that visible instead of mysterious.
 */
// Explicit .ts extensions: this runs under `node --experimental-strip-types`,
// which is ESM and does not do extension resolution. It works without a
// bundler because catalog.ts's only cross-alias import is `import type`,
// which type-stripping erases before Node ever tries to resolve it.
import { categories, products } from '../content/catalog.ts'
import { categoryImage, galleryImages, mediaCoverage } from '../lib/media.ts'

const coverage = mediaCoverage(products.map((product) => product.slug))
const pct = coverage.total === 0 ? 0 : Math.round((coverage.withImage / coverage.total) * 100)

console.log('\nECO — image coverage\n' + '─'.repeat(48))
console.log(`Products    ${coverage.withImage}/${coverage.total} (${pct}%)`)

const withCategoryImage = categories.filter((c) => categoryImage(c.slug)).length
console.log(`Categories  ${withCategoryImage}/${categories.length}`)
console.log(`Gallery     ${galleryImages().length} image(s)`)

if (coverage.unmatched.length > 0) {
  console.log(
    `\n⚠  ${coverage.unmatched.length} file(s) in public/products/ match no article.` +
      '\n   These are being ignored — check the filename against the slug:',
  )
  for (const slug of coverage.unmatched) console.log(`   · ${slug}`)
}

if (coverage.missing.length > 0) {
  console.log(`\nStill without a photo (${coverage.missing.length}):`)

  // Grouped by category, because photos should be shot a category at a time.
  for (const category of categories) {
    const missing = products
      .filter((p) => p.categorySlug === category.slug)
      .filter((p) => coverage.missing.includes(p.slug))

    if (missing.length === 0) continue
    console.log(`\n  ${category.code}  ${category.name.de}`)
    for (const product of missing) console.log(`    · ${product.slug}`)
  }
} else if (coverage.total > 0) {
  console.log('\n✓ Every article has a photo.')
}

console.log('\nNaming rules: public/products/README.md\n')
