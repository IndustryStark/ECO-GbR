import type { ReactNode } from 'react'

/**
 * The real <html>/<body> shell lives in `app/[locale]/layout.tsx`, because the
 * `lang` attribute depends on the active locale. This root simply passes
 * through, per the next-intl App Router setup.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children
}
