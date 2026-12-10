import type { AppPathname } from '@/i18n/routing'
import type { Messages } from '@/content/i18n'

export type NavItem = {
  template: AppPathname
  labelKey: keyof Messages['nav']
}

export const NAV_ITEMS: readonly NavItem[] = [
  { template: '/sortiment', labelKey: 'sortiment' },
  { template: '/ueber-uns', labelKey: 'about' },
  { template: '/service', labelKey: 'service' },
  { template: '/galerie', labelKey: 'gallery' },
  { template: '/kontakt', labelKey: 'contact' },
]
