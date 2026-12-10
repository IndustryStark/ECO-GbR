import { getLocale, getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { localizedPath } from '@/lib/paths'
import { NotFoundView } from '@/components/sections/NotFoundView'

export default async function LocaleNotFound() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations('notFound')
  const tc = await getTranslations('common')

  return (
    <NotFoundView
      code={t('code')}
      title={t('title')}
      lead={t('lead')}
      homeLabel={t('home')}
      homeHref={localizedPath('/', locale)}
      rangeLabel={tc('viewRange')}
      rangeHref={localizedPath('/sortiment', locale)}
    />
  )
}
