import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { extname, join } from 'node:path'

/**
 * Filesystem-backed image lookup.
 *
 * Photography is resolved by convention, not by a field in `content/catalog.ts`:
 * drop `public/products/aluschale-gastro-2kg.webp` into place and that article
 * shows a photo on the next build. Nobody has to remember to also edit a data
 * file, and there is no way for the data and the folder to disagree.
 *
 * SERVER ONLY. This reads the filesystem at build time, so it must never be
 * imported from a component marked `'use client'`. Every caller today is a
 * server component; keep it that way.
 *
 * Directories are indexed once per process and cached — for 257 articles that
 * is one `readdir` instead of 257 `existsSync` calls.
 */

/** Preferred first: the browser gets the best format we have on disk. */
const EXTENSIONS = ['.avif', '.webp', '.jpg', '.jpeg', '.png', '.svg'] as const

export type MediaFolder = 'products' | 'categories' | 'gallery'

const PUBLIC_DIR = join(process.cwd(), 'public')
const caches = new Map<MediaFolder, Map<string, string>>()

function rank(file: string): number {
  const index = EXTENSIONS.indexOf(
    extname(file).toLowerCase() as (typeof EXTENSIONS)[number],
  )
  return index === -1 ? Number.POSITIVE_INFINITY : index
}

/**
 * Map filenames to `slug → best file`, ignoring anything that is not an image.
 *
 * Pure and exported so the extension-preference rules are unit-testable
 * without touching the filesystem — if both `x.jpg` and `x.webp` are on disk,
 * the browser should get the webp.
 */
export function indexFiles(files: readonly string[]): Map<string, string> {
  const index = new Map<string, string>()

  for (const file of files) {
    const ext = extname(file).toLowerCase()
    if (!EXTENSIONS.includes(ext as (typeof EXTENSIONS)[number])) continue

    const slug = file.slice(0, -ext.length)
    const existing = index.get(slug)
    if (existing && rank(existing) <= rank(file)) continue

    index.set(slug, file)
  }

  return index
}

function indexFolder(folder: MediaFolder): Map<string, string> {
  const cached = caches.get(folder)
  if (cached) return cached

  const dir = join(PUBLIC_DIR, folder)
  const files = existsSync(dir) ? readdirSync(dir) : []

  const index = new Map<string, string>()
  for (const [slug, file] of indexFiles(files)) {
    index.set(slug, `/${folder}/${file}`)
  }

  caches.set(folder, index)
  return index
}

/** Public URL for an article's photo, or undefined if none has been added. */
export function productImage(slug: string): string | undefined {
  return indexFolder('products').get(slug)
}

/** Public URL for a category's header image, or undefined. */
export function categoryImage(slug: string): string | undefined {
  return indexFolder('categories').get(slug)
}

/** Every gallery image, sorted by filename so the order is controllable. */
export function galleryImages(): string[] {
  return [...indexFolder('gallery').values()].sort((a, b) => a.localeCompare(b))
}

export type GalleryPhoto = { src: string; alt: string }

/**
 * Gallery images with their alt text.
 *
 * Alt text comes from a sidecar file next to the image
 * (`01-lager.webp` → `01-lager.alt.txt`), because whoever uploads the photos
 * is the person who knows what is in them, and they should not need to open a
 * code editor to describe it. Falls back to the supplied default rather than
 * shipping an empty alt.
 */
export function galleryPhotos(fallbackAlt: string): GalleryPhoto[] {
  const dir = join(PUBLIC_DIR, 'gallery')

  return galleryImages().map((src) => {
    const file = src.slice('/gallery/'.length)
    const slug = file.slice(0, -extname(file).length)
    const sidecar = join(dir, `${slug}.alt.txt`)

    let alt = fallbackAlt
    if (existsSync(sidecar)) {
      const text = readFileSync(sidecar, 'utf8').trim()
      if (text) alt = text
    }

    return { src, alt }
  })
}

/** Coverage report, used by `pnpm images:check`. */
export function mediaCoverage(slugs: readonly string[]): {
  total: number
  withImage: number
  missing: string[]
  unmatched: string[]
} {
  const index = indexFolder('products')
  const known = new Set(slugs)

  return {
    total: slugs.length,
    withImage: slugs.filter((slug) => index.has(slug)).length,
    missing: slugs.filter((slug) => !index.has(slug)),
    // Files on disk whose name matches no article — almost always a typo.
    unmatched: [...index.keys()].filter((slug) => !known.has(slug)),
  }
}
