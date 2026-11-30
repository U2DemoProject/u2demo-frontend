import { useMemo } from 'react'
import { useLanguage } from './LanguageContext.jsx'

// Map each UI language to a BCP-47 locale for Intl formatting. Dutch is the
// Belgian pilot's language, so nl-BE; the rest use their European locale.
const LOCALES = {
  en: 'en-GB',
  nl: 'nl-BE',
  fr: 'fr-FR',
  it: 'it-IT',
  pt: 'pt-PT',
}

export function localeFor(language) {
  return LOCALES[language] ?? 'en-GB'
}

export function formatDateIn(language, date, options) {
  if (!date) return '—'
  const d = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(d.getTime())) return '—'
  return new Intl.DateTimeFormat(
    localeFor(language),
    options ?? { day: '2-digit', month: '2-digit', year: 'numeric' },
  ).format(d)
}

export function formatNumberIn(language, value, options) {
  if (value == null || value === '' || Number.isNaN(Number(value))) return '—'
  return new Intl.NumberFormat(localeFor(language), options).format(Number(value))
}

// Formatters bound to the active language — use inside components.
export function useFormatters() {
  const { language } = useLanguage()
  return useMemo(
    () => ({
      locale: localeFor(language),
      formatDate: (date, options) => formatDateIn(language, date, options),
      formatNumber: (value, options) => formatNumberIn(language, value, options),
    }),
    [language],
  )
}
