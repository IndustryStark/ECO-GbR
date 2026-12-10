import type { Locale } from '@/i18n/routing'
import { de, type Messages } from './de'
import { tr } from './tr'
import { en } from './en'

const MESSAGES: Record<Locale, Messages> = { de, tr, en }

export function messagesFor(locale: Locale): Messages {
  return MESSAGES[locale]
}

export type { Messages }
