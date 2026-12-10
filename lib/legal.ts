/**
 * A German USt-IdNr. is the country code plus exactly nine digits — nothing
 * else. We check it rather than trusting it because the number carried over
 * from the old site does not match, and a wrong identifier in an Impressum is
 * the kind of thing that attracts a Abmahnung. The check stays visible in
 * development instead of quietly passing.
 */
const GERMAN_VAT_ID = /^DE ?\d{9}$/

export function isGermanVatId(value: string): boolean {
  return GERMAN_VAT_ID.test(value.trim())
}
