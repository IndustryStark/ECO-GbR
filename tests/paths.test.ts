import { describe, expect, it } from 'vitest'
import { languageAlternates, localizedPath, matchPathname } from '@/lib/paths'

describe('localizedPath', () => {
  it('keeps the default locale un-prefixed', () => {
    expect(localizedPath('/', 'de')).toBe('/')
    expect(localizedPath('/sortiment', 'de')).toBe('/sortiment')
    expect(localizedPath('/kontakt', 'de')).toBe('/kontakt')
  })

  it('prefixes non-default locales', () => {
    expect(localizedPath('/', 'tr')).toBe('/tr')
    expect(localizedPath('/', 'en')).toBe('/en')
  })

  it('uses the translated segment for each locale', () => {
    expect(localizedPath('/sortiment', 'tr')).toBe('/tr/urunler')
    expect(localizedPath('/sortiment', 'en')).toBe('/en/products')
    expect(localizedPath('/ueber-uns', 'tr')).toBe('/tr/hakkimizda')
    expect(localizedPath('/ueber-uns', 'en')).toBe('/en/about')
    expect(localizedPath('/impressum', 'tr')).toBe('/tr/kunye')
    expect(localizedPath('/impressum', 'en')).toBe('/en/imprint')
  })

  it('substitutes dynamic segments', () => {
    expect(
      localizedPath('/sortiment/[category]', 'de', { category: 'alu-schalen' }),
    ).toBe('/sortiment/alu-schalen')

    expect(
      localizedPath('/sortiment/[category]', 'tr', { category: 'getraenke' }),
    ).toBe('/tr/urunler/getraenke')

    expect(
      localizedPath('/sortiment/[category]/[product]', 'en', {
        category: 'folien',
        product: 'alufolie-800g-11my',
      }),
    ).toBe('/en/products/folien/alufolie-800g-11my')
  })

  it('encodes params rather than emitting a broken URL', () => {
    expect(localizedPath('/sortiment/[category]', 'de', { category: 'a b' })).toBe(
      '/sortiment/a%20b',
    )
  })

  it('never emits a double slash or a trailing slash', () => {
    for (const path of [
      localizedPath('/', 'tr'),
      localizedPath('/sortiment', 'en'),
      localizedPath('/sortiment/[category]', 'tr', { category: 'kaese' }),
    ]) {
      expect(path).not.toMatch(/\/\//)
      expect(path === '/' || !path.endsWith('/')).toBe(true)
    }
  })
})

describe('matchPathname', () => {
  it('identifies the default-locale routes', () => {
    expect(matchPathname('/')).toMatchObject({ template: '/', locale: 'de' })
    expect(matchPathname('/sortiment')).toMatchObject({
      template: '/sortiment',
      locale: 'de',
    })
  })

  it('identifies prefixed routes and their locale', () => {
    expect(matchPathname('/tr/urunler')).toMatchObject({
      template: '/sortiment',
      locale: 'tr',
    })
    expect(matchPathname('/en/about')).toMatchObject({
      template: '/ueber-uns',
      locale: 'en',
    })
  })

  it('extracts dynamic params', () => {
    expect(matchPathname('/sortiment/alu-schalen')).toMatchObject({
      template: '/sortiment/[category]',
      locale: 'de',
      params: { category: 'alu-schalen' },
    })

    expect(matchPathname('/en/products/folien/alufolie-800g-11my')).toMatchObject({
      template: '/sortiment/[category]/[product]',
      locale: 'en',
      params: { category: 'folien', product: 'alufolie-800g-11my' },
    })
  })

  it('round-trips with localizedPath across every locale', () => {
    const original = '/tr/urunler/kaese'
    const found = matchPathname(original)
    expect(found).not.toBeNull()
    if (!found) return

    expect(localizedPath(found.template, 'tr', found.params)).toBe(original)
    expect(localizedPath(found.template, 'de', found.params)).toBe(
      '/sortiment/kaese',
    )
    expect(localizedPath(found.template, 'en', found.params)).toBe(
      '/en/products/kaese',
    )
  })

  it('tolerates a trailing slash', () => {
    expect(matchPathname('/tr/urunler/')).toMatchObject({
      template: '/sortiment',
      locale: 'tr',
    })
  })

  it('returns null for unknown routes', () => {
    expect(matchPathname('/does-not-exist')).toBeNull()
    expect(matchPathname('/en/nope/nope/nope/nope')).toBeNull()
  })
})

describe('languageAlternates', () => {
  it('returns one absolute URL per locale', () => {
    const alts = languageAlternates('/sortiment')
    expect(Object.keys(alts).sort()).toEqual(['de', 'en', 'tr'])
    for (const url of Object.values(alts)) {
      expect(url).toMatch(/^https?:\/\//)
    }
  })

  it('carries dynamic params into every locale', () => {
    const alts = languageAlternates('/sortiment/[category]', {
      category: 'pizzakarton',
    })
    expect(alts.de).toContain('/sortiment/pizzakarton')
    expect(alts.tr).toContain('/tr/urunler/pizzakarton')
    expect(alts.en).toContain('/en/products/pizzakarton')
  })
})
