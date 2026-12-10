import { describe, expect, it } from 'vitest'
import { indexFiles } from '@/lib/media'
import { products } from '@/content/catalog'

describe('image file indexing', () => {
  it('maps a filename to the article slug', () => {
    const index = indexFiles(['aluschale-gastro-2kg.webp'])
    expect(index.get('aluschale-gastro-2kg')).toBe('aluschale-gastro-2kg.webp')
  })

  it('prefers the better format when several exist for one slug', () => {
    // Order on disk is arbitrary, so both directions must resolve the same.
    expect(indexFiles(['x.jpg', 'x.webp']).get('x')).toBe('x.webp')
    expect(indexFiles(['x.webp', 'x.jpg']).get('x')).toBe('x.webp')
    expect(indexFiles(['x.webp', 'x.avif']).get('x')).toBe('x.avif')
    expect(indexFiles(['x.png', 'x.jpeg']).get('x')).toBe('x.jpeg')
  })

  it('ignores non-image files, including the docs and .gitkeep', () => {
    const index = indexFiles([
      'README.md',
      '.gitkeep',
      '01-lager.alt.txt',
      '01-lager.webp',
    ])
    expect([...index.keys()]).toEqual(['01-lager'])
  })

  it('is case-insensitive about the extension', () => {
    expect(indexFiles(['Foo.WEBP']).get('Foo')).toBe('Foo.WEBP')
  })

  it('keeps dots inside the filename intact', () => {
    // "alufolie-45cm-120m" style slugs are fine, but guard the general case.
    const index = indexFiles(['ajvar-6x2.65l.webp'])
    expect(index.get('ajvar-6x2.65l')).toBe('ajvar-6x2.65l.webp')
  })
})

describe('catalogue slugs are usable as filenames', () => {
  it('contains no characters that would break a filename or URL', () => {
    for (const product of products) {
      expect(
        product.slug,
        `${product.slug} is not filename-safe`,
      ).toMatch(/^[a-z0-9][a-z0-9._-]*$/)
    }
  })

  it('has no duplicate slugs — two articles cannot share one photo', () => {
    const slugs = products.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})
