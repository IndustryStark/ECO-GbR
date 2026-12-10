import { describe, expect, it } from 'vitest'
import { isGermanVatId } from '@/lib/legal'
import { company, vatIdFormatValid } from '@/content/company'

describe('isGermanVatId', () => {
  it('accepts the German format, with or without the space', () => {
    expect(isGermanVatId('DE123456789')).toBe(true)
    expect(isGermanVatId('DE 123456789')).toBe(true)
    expect(isGermanVatId('  DE123456789  ')).toBe(true)
  })

  it('rejects the wrong number of digits', () => {
    expect(isGermanVatId('DE12345678')).toBe(false)
    expect(isGermanVatId('DE1234567890')).toBe(false)
  })

  it('rejects other countries and stray characters', () => {
    expect(isGermanVatId('ATU12345678')).toBe(false)
    expect(isGermanVatId('DE12345678X')).toBe(false)
    expect(isGermanVatId('')).toBe(false)
  })
})

describe('the published VAT ID', () => {
  /*
   * This test is meant to fail the day a corrected number lands — that is the
   * signal to flip the flag and drop the development notice, not a bug.
   */
  it('is still the malformed one carried over from the old site', () => {
    expect(company.vatId).toBe('DE 774221850121835')
    expect(vatIdFormatValid).toBe(false)
  })
})
