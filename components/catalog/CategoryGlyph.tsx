import type { ReactNode } from 'react'
import type { Glyph } from '@/content/catalog'
import { cn } from '@/lib/cn'

/**
 * One line glyph per category. Drawn rather than sourced so the whole set
 * shares a stroke weight and reads as a system — and so the catalogue looks
 * deliberate before a single product photograph exists.
 */
const PATHS: Record<Glyph, ReactNode> = {
  tray: (
    <>
      <path d="M3.5 7.5h17l-1.8 11a1.5 1.5 0 0 1-1.5 1.2H6.8a1.5 1.5 0 0 1-1.5-1.2L3.5 7.5Z" />
      <path d="M2.5 7.5 4 4.6h16l1.5 2.9" />
      <path d="M9 11v5M15 11v5" />
    </>
  ),
  cup: (
    <>
      <path d="M5.5 8h13l-1.4 11a1.6 1.6 0 0 1-1.6 1.4H8.5A1.6 1.6 0 0 1 6.9 19L5.5 8Z" />
      <path d="M4 5.2h16v2.6H4z" />
      <path d="M8 12.5h8" />
    </>
  ),
  film: (
    <>
      <ellipse cx="7" cy="9" rx="4" ry="4.5" />
      <path d="M7 4.5h9.5c2.2 0 4 2 4 4.5s-1.8 4.5-4 4.5H7" />
      <path d="M16.5 13.5 20 20l-4-1.4L12.5 20l1.4-6.5" />
    </>
  ),
  menubox: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="1.8" />
      <path d="M3 11h18" />
      <path d="M12 11v8.5" />
      <path d="M6.5 7.5V5.2a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v2.3" />
    </>
  ),
  pizza: (
    <>
      <rect x="3" y="5.5" width="18" height="13.5" rx="1.6" />
      <path d="M12 8.5 8 16h8l-4-7.5Z" />
      <path d="M3 9.5h3M18 9.5h3" />
    </>
  ),
  pouch: (
    <>
      <path d="M6 7.5h12v11.4a1.6 1.6 0 0 1-1.6 1.6H7.6A1.6 1.6 0 0 1 6 18.9V7.5Z" />
      <path d="M5 5h14v2.5H5z" />
      <path d="M9.5 11.5h5" />
    </>
  ),
  plate: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="5" />
    </>
  ),
  saladbox: (
    <>
      <path d="M4 11.5h16v7.2a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.7v-7.2Z" />
      <path d="M4 11.5 6.2 5a1.5 1.5 0 0 1 1.4-1h8.8a1.5 1.5 0 0 1 1.4 1l2.2 6.5" />
      <path d="M12 11.5v8.7" />
    </>
  ),
  bag: (
    <>
      <path d="M4.5 7.5h15l-1 12.2a1.5 1.5 0 0 1-1.5 1.3H7a1.5 1.5 0 0 1-1.5-1.3l-1-12.2Z" />
      <path d="M8.8 7.5V5.4a3.2 3.2 0 0 1 6.4 0v2.1" />
    </>
  ),
  lidcup: (
    <>
      <path d="M6 9h12l-1.1 9.9a1.6 1.6 0 0 1-1.6 1.4H8.7a1.6 1.6 0 0 1-1.6-1.4L6 9Z" />
      <ellipse cx="12" cy="6.6" rx="7.2" ry="2.6" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 3.2h4v3.1c0 .9.3 1.7.9 2.4l.9 1a3.6 3.6 0 0 1 .9 2.4v7.3a1.6 1.6 0 0 1-1.6 1.6H8.9a1.6 1.6 0 0 1-1.6-1.6v-7.3c0-.9.3-1.7.9-2.4l.9-1c.6-.7.9-1.5.9-2.4V3.2Z" />
      <path d="M7.3 14h9.4" />
    </>
  ),
  milk: (
    <>
      <path d="M6.5 9.5h11v9.4a1.6 1.6 0 0 1-1.6 1.6H8.1a1.6 1.6 0 0 1-1.6-1.6V9.5Z" />
      <path d="m6.5 9.5 2.4-4.2h6.2l2.4 4.2" />
      <path d="M8.9 5.3 12 9.5l3.1-4.2" />
    </>
  ),
  cheese: (
    <>
      <path d="M3.2 15.5 19 6.2a1.4 1.4 0 0 1 2.1 1.2v8.7a1.4 1.4 0 0 1-1.4 1.4H4.6a1.4 1.4 0 0 1-1.4-1.4v-.6Z" />
      <circle cx="9.5" cy="14.4" r="1.1" />
      <circle cx="15.5" cy="12.6" r="1.1" />
    </>
  ),
  can: (
    <>
      <ellipse cx="12" cy="6" rx="6.5" ry="2.6" />
      <path d="M5.5 6v12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6" />
      <path d="M5.5 10.5c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6" />
    </>
  ),
  sack: (
    <>
      <path d="M7.5 8.2h9l1.7 9.6a2.4 2.4 0 0 1-2.4 2.8H8.2a2.4 2.4 0 0 1-2.4-2.8l1.7-9.6Z" />
      <path d="M7.5 8.2 9 4.4a1 1 0 0 1 .9-.6h4.2a1 1 0 0 1 .9.6l1.5 3.8" />
      <path d="M9.6 13.5h4.8" />
    </>
  ),
  snowflake: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      <path d="m9.4 4.9 2.6 2.4 2.6-2.4M9.4 19.1l2.6-2.4 2.6 2.4" />
    </>
  ),
  napkin: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="2.2" />
      <path d="M3.6 14.4 14.4 3.6" />
      <path d="M9.2 20.4 20.4 9.2" />
    </>
  ),
  spice: (
    <>
      <path d="M7.4 9.5h9.2v9.4a2 2 0 0 1-2 2h-5.2a2 2 0 0 1-2-2V9.5Z" />
      <path d="M7 6.6h10a1 1 0 0 1 1 1v1.9H6V7.6a1 1 0 0 1 1-1Z" />
      <path d="M10.4 3.2v3.4M13.6 3.2v3.4" />
      <path d="M11 13.2h.01M13 15.6h.01M10.6 17.4h.01" />
    </>
  ),
  spray: (
    <>
      <path d="M8 9.5h6.6v9.9a1.6 1.6 0 0 1-1.6 1.6H9.6A1.6 1.6 0 0 1 8 19.4V9.5Z" />
      <path d="M9.4 9.5V6.8a1 1 0 0 1 1-1h1.8a1 1 0 0 1 1 1v2.7" />
      <path d="M13.2 4.2h3.2l1.4 2.2" />
      <path d="M19.4 3.4h.01M20.6 6.2h.01M19.4 9h.01" />
    </>
  ),
  vegetable: (
    <>
      <path d="M12.6 9.2c3.4-1.4 6.7.4 7.3 3.6.6 3.4-2 6.6-5.8 7.4-3.9.8-7.6-1.1-8.4-4.4-.7-2.9 1-5.6 4-6.4" />
      <path d="M12.6 9.2c-.5-2.3.4-4.4 2.4-5.6" />
      <path d="M12.6 9.2c-1.7-1-3.7-.9-5.2.3" />
    </>
  ),
  crate: (
    <>
      <rect x="3.2" y="6.8" width="17.6" height="12.6" rx="1.8" />
      <path d="M3.2 11h17.6M3.2 15.2h17.6" />
      <path d="M8.6 6.8v12.6M15.4 6.8v12.6" />
    </>
  ),
  // A cut of meat with marbling. The earlier attempt collapsed into a plain
  // circle at 24px, which was indistinguishable from the `plate` glyph.
  meat: (
    <>
      <path d="M5.4 13c0-4.4 3.7-7.8 8.3-7.8 3.9 0 6.7 2.6 6.7 6.1 0 5.1-4.3 8.7-9.2 8.7-3.5 0-5.8-2.7-5.8-7Z" />
      <path d="M10.2 10.1c2.3-.7 4.6.4 5.4 2.5.8 2.1-.2 4.4-2.4 5.2" />
    </>
  ),
}

type CategoryGlyphProps = {
  glyph: Glyph
  className?: string
}

export function CategoryGlyph({ glyph, className }: CategoryGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('block', className)}
    >
      {PATHS[glyph]}
    </svg>
  )
}
