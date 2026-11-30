import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from './translations.js'

const LanguageContext = createContext(null)

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'nl', label: 'Dutch' },
  { code: 'fr', label: 'French' },
  { code: 'it', label: 'Italian' },
  { code: 'pt', label: 'Portuguese' },
]

const STORAGE_KEY = 'u2demo_lang'
const DEFAULT_LANGUAGE = 'en'

function readStoredLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === stored) ? stored : DEFAULT_LANGUAGE
}

// Replace {token} placeholders in a string with the provided params.
function interpolate(text, params) {
  if (!params) return text
  return text.replace(/\{(\w+)\}/g, (match, key) =>
    key in params ? String(params[key]) : match,
  )
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readStoredLanguage)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage failures (e.g. private browsing) — language still works for the session.
    }
  }, [language])

  const setLanguage = useCallback((code) => {
    if (SUPPORTED_LANGUAGES.some((lang) => lang.code === code)) {
      setLanguageState(code)
    }
  }, [])

  // t(englishString, params?) — returns the translation for the active language,
  // falling back to the English key itself when no translation exists. English is
  // the source language, so its "dictionary" is just the keys.
  const t = useCallback(
    (key, params) => {
      const dictionary = translations[language]
      const value = dictionary && key in dictionary ? dictionary[key] : key
      return interpolate(value, params)
    },
    [language],
  )

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
