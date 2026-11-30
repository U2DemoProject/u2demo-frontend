import { useLanguage } from '../i18n/LanguageContext.jsx'

// Shown in the chart body while real readings are being fetched, so the user
// knows data is still loading instead of seeing sample data flash first.
export default function ChartLoading() {
  const { t } = useLanguage()
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-brand-gray-medium">
      <span
        className="h-8 w-8 animate-spin rounded-full border-2 border-brand-gray-border border-t-brand-purple-light"
        aria-hidden="true"
      />
      <span className="text-sm font-medium">{t('Loading data…')}</span>
    </div>
  )
}
