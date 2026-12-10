import { isGermanVatId } from '@/lib/legal'
import { categories, products } from './catalog'

/**
 * Single source of truth for every company detail on the site.
 *
 * The old site retyped the address and phone number on each page and they had
 * already drifted apart (the About page said "Eco GmbH", the Impressum said
 * "Eco GbR"). Everything — footer, contact page, Impressum, JSON-LD, metadata —
 * reads from here.
 */

export const company = {
  /** Legal form per the Impressum. See `legalReview` below. */
  legalName: 'ECO GbR',
  tradeName: 'ECO Grosshandel',
  shortName: 'ECO',

  partners: ['Temel Kucukkaya', 'Erhan Citil'],

  address: {
    street: 'Maicostraße 9',
    postalCode: '71083',
    city: 'Herrenberg',
    region: 'Baden-Württemberg',
    countryCode: 'DE',
    country: 'Deutschland',
  },

  phone: {
    /** Landline, as printed. */
    display: '07032 9545591',
    international: '+49 7032 9545591',
    href: 'tel:+4970329545591',
  },

  mobile: [
    { display: '0173 5723712', href: 'tel:+491735723712' },
    { display: '0173 9582730', href: 'tel:+491739582730' },
  ],

  /** WhatsApp uses the first mobile number. */
  whatsapp: {
    number: '491735723712',
    href: 'https://wa.me/491735723712',
  },

  email: 'info@eco-grosshandel.de',
  emailHref: 'mailto:info@eco-grosshandel.de',

  instagram: 'https://www.instagram.com/eco_grosshandel/',

  /** Mon–Fri 08:00–17:00. Weekend closed. Indexed 0 = Sunday. */
  openingHours: {
    days: [1, 2, 3, 4, 5] as const,
    opens: '08:00',
    closes: '17:00',
    timeZone: 'Europe/Berlin',
  },

  /**
   * The physical operation. These are proof points a competitor cannot
   * copy-paste, so they belong on the site rather than in a brochure.
   */
  facility: {
    warehouseSqm: 1500,
    officesOnSite: true,
    /** Collection is possible — trade customers only, same as delivery. */
    pickup: true,
    tradeOnly: true,
  },

  stats: {
    /**
     * Derived from the catalogue, never typed by hand. These numbers appear in
     * the hero, the metadata, the stats band and the FAQ across three locales;
     * the previous hard-coded 257 went stale the moment the real range landed.
     */
    products: products.length,
    categories: categories.length,
    employees: 10,
    /**
     * No founding year is published anywhere — on the old site, in the
     * Impressum, or in any directory listing. Deliberately absent rather
     * than invented. Add it here and it will appear in the stats band.
     */
    foundedYear: null as number | null,
  },

  /**
   * Umsatzsteuer-Identifikationsnummer exactly as published in the Impressum
   * of eco-grosshandel.de. It is carried over verbatim on the owners'
   * instruction — see `vatIdFormatValid` below, which is not a typo on our
   * side but a warning about the number itself.
   */
  vatId: 'DE 774221850121835',

  legalReview: {
    /**
     * Settled by the live Impressum: it registers "Eco Gbr", represented by
     * Temel Kucukkaya and Erhan Citil. The old About page's "Eco GmbH" was
     * the mistake, not the Impressum.
     */
    legalFormConfirmed: true,
  },
} as const

export type Company = typeof company

/**
 * False, today: the published ID has fifteen digits where German VAT numbers
 * have nine. We print what the owners print, and keep saying so in
 * development until a tax adviser confirms or replaces it.
 */
export const vatIdFormatValid = isGermanVatId(company.vatId)

export const formattedAddress = [
  company.address.street,
  `${company.address.postalCode} ${company.address.city}`,
].join(', ')

/**
 * Is the business open right now, in its own timezone?
 * Pure function of the passed date so it is testable and SSR-safe.
 */
export function isOpenAt(date: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: company.openingHours.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0')
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0')

  const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(
    weekday,
  )
  const openDays: readonly number[] = company.openingHours.days
  if (!openDays.includes(dayIndex)) return false

  const [openH = 0, openM = 0] = company.openingHours.opens.split(':').map(Number)
  const [closeH = 0, closeM = 0] = company.openingHours.closes
    .split(':')
    .map(Number)

  const now = hour * 60 + minute
  return now >= openH * 60 + openM && now < closeH * 60 + closeM
}
