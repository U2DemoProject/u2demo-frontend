import { SUPPORTED_LANGUAGES, useLanguage } from '../i18n/LanguageContext.jsx'

// Segmented toggle that switches the whole interface between the supported
// languages. Lives in the settings sections (Configuration / Profile pages).
export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-black sm:text-3xl">{t('Language')}</h2>
      <p className="mt-1 text-sm text-brand-gray-medium">
        {t('Choose the language for the interface')}
      </p>

      <div
        role="group"
        aria-label={t('Language')}
        className="mt-4 flex flex-wrap gap-1 rounded-xl border border-brand-gray-dark p-1"
      >
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isActive = language === lang.code
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-lg px-5 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-brand-purple-light text-white'
                  : 'text-brand-gray-medium hover:text-brand-gray-dark'
              }`}
            >
              {t(lang.label)}
            </button>
          )
        })}
      </div>
    </section>
  )
}
