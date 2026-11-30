import { useState } from 'react'
import { SearchIcon } from './icons.jsx'
import FileRow from './FileRow.jsx'
import Pagination from './Pagination.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const PAGE_SIZE = 10

export default function DocumentsListCard({ documents, onDownload }) {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  function handleQueryChange(value) {
    setQuery(value)
    setPage(1)
  }

  const trimmedQuery = query.trim().toLowerCase()
  const filtered = documents.filter(
    (doc) =>
      doc.fileName.toLowerCase().includes(trimmedQuery) ||
      doc.format.toLowerCase().includes(trimmedQuery) ||
      doc.uploadDate.includes(trimmedQuery),
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <>
      <div className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-brand-gray-dark">{t('Search document')}</h2>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full">
            <input
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder={t('Search by name, format or date')}
              className="w-full rounded-lg border border-brand-gray-dark px-5 py-2.5 pr-12 text-sm text-brand-gray-dark outline-none placeholder:text-brand-gray-medium focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light sm:pr-5"
            />
            <SearchIcon className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-brand-gray-medium sm:hidden" />
          </div>
          <button
            type="button"
            className="hidden shrink-0 cursor-pointer items-center gap-2 rounded-full bg-brand-purple-light px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium sm:flex"
          >
            {t('Search')}
            <SearchIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <div className="hidden items-center gap-6 px-6 pb-3 text-xs font-semibold uppercase tracking-wide text-brand-gray-dark sm:flex">
          <span className="flex-1">{t('File name')}</span>
          <span className="sm:w-14">{t('Format')}</span>
          <span>{t('Upload date')}</span>
          <span className="w-9 text-center">{t('Download')}</span>
        </div>

        {pageItems.length === 0 ? (
          <p className="px-6 text-sm text-brand-gray-medium">
            {t(documents.length === 0 ? 'No documents to show yet.' : 'No documents found.')}
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {pageItems.map((doc) => (
              <FileRow
                key={doc.id}
                name={doc.fileName}
                format={doc.format}
                date={doc.uploadDate}
                onDownload={() => onDownload?.(doc)}
              />
            ))}
          </div>
        )}

        <Pagination page={currentPage} pageCount={pageCount} onChange={setPage} />
      </div>
    </>
  )
}
