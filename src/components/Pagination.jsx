import { ArrowLeftIcon, ArrowRightIcon } from './icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const WINDOW_SIZE = 7

export default function Pagination({ page, pageCount, onChange }) {
  const { t } = useLanguage()
  if (pageCount <= 1) return null

  let start = Math.max(1, page - Math.floor(WINDOW_SIZE / 2))
  const end = Math.min(pageCount, start + WINDOW_SIZE - 1)
  start = Math.max(1, end - WINDOW_SIZE + 1)
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  const isFirst = page === 1
  const isLast = page === pageCount

  return (
    <div className="mt-6 grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
      <div className="order-1 flex items-center justify-center gap-2 sm:order-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={isFirst}
          aria-label={t('Previous page')}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
            isFirst
              ? 'cursor-not-allowed border border-brand-gray-border text-brand-gray-medium opacity-40'
              : 'cursor-pointer bg-brand-purple-medium text-white hover:bg-brand-purple-dark'
          }`}
        >
          <ArrowLeftIcon className="h-4 w-4" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-label={`Go to page ${p}`}
            aria-current={p === page ? 'page' : undefined}
            className={`relative flex h-9 w-9 cursor-pointer items-center justify-center text-sm font-semibold transition-colors ${
              p === page
                ? 'text-brand-gray-dark'
                : 'text-brand-gray-medium hover:text-brand-gray-dark'
            }`}
          >
            {p}
            {p === page && (
              <span
                className="absolute bottom-1 h-0.5 w-5 rounded-full bg-brand-purple-medium"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onChange(Math.min(pageCount, page + 1))}
          disabled={isLast}
          aria-label={t('Next page')}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
            isLast
              ? 'cursor-not-allowed border border-brand-gray-border text-brand-gray-medium opacity-40'
              : 'cursor-pointer bg-brand-purple-medium text-white hover:bg-brand-purple-dark'
          }`}
        >
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="order-1 hidden sm:block" aria-hidden="true" />

      <span className="order-2 text-center text-sm font-semibold text-brand-gray-dark sm:order-3 sm:text-right">
        {t('Page {page} of {pageCount}', { page, pageCount })}
      </span>
    </div>
  )
}
