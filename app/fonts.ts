import { Archivo, Schibsted_Grotesk } from 'next/font/google'

/**
 * Archivo — industrial grotesk with a signage/freight quality. Headings,
 * labels and all tabular figures.
 */
export const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-archivo',
  display: 'swap',
})

/**
 * Schibsted Grotesk — warmer and more open than Archivo, for body copy.
 * `latin-ext` matters here: Turkish needs ı, İ, ş, ğ.
 */
export const schibsted = Schibsted_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-schibsted',
  display: 'swap',
})
