import { useState } from 'react'
import { DownloadIcon, SearchIcon } from '../components/icons.jsx'

const invoices = [
  { id: 'inv-2026-07', name: 'Invoice_July.PDF', uploadDate: '20-07-2026' },
  { id: 'inv-2026-06', name: 'Invoice_June_2026.PDF', uploadDate: '20-06-2026' },
  { id: 'inv-2026-05', name: 'Invoice_May_2026.PDF', uploadDate: '20-05-2026' },
  { id: 'inv-2026-04', name: 'Invoice_April_2026.PDF', uploadDate: '20-04-2026' },
  { id: 'inv-2026-03', name: 'Invoice_March_2026.PDF', uploadDate: '20-03-2026' },
  { id: 'inv-2026-02', name: 'Invoice_February_2026.PDF', uploadDate: '20-02-2026' },
  { id: 'inv-2026-01', name: 'Invoice_January_2026.PDF', uploadDate: '20-01-2026' },
]

export default function InvoicesPage() {
  const [query, setQuery] = useState('')

  function handleSearch(event) {
    event.preventDefault()
  }

  function handleDownload(invoice) {
    console.info(`Download requested for ${invoice.id} — not wired to a backend yet.`)
  }

  const trimmedQuery = query.trim().toLowerCase()
  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.name.toLowerCase().includes(trimmedQuery) ||
      invoice.uploadDate.includes(trimmedQuery),
  )
  let hasVisibleBefore = false

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-brand-gray-dark">Search invoice</h2>
        <form onSubmit={handleSearch} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or date"
              className="w-full rounded-lg border border-brand-gray-dark px-5 py-2.5 pr-12 text-sm text-brand-gray-dark outline-none placeholder:text-brand-gray-medium focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light sm:pr-5"
            />
            <SearchIcon className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-brand-gray-medium sm:hidden" />
          </div>
          <button
            type="submit"
            className="hidden shrink-0 cursor-pointer items-center gap-2 rounded-full bg-brand-purple-light px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium sm:flex"
          >
            Search
            <SearchIcon className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <div className="hidden items-center gap-4 px-6 pb-3 text-xs font-semibold uppercase tracking-wide text-brand-gray-dark sm:flex">
          <span className="flex-1">File name</span>
          <span>Upload date</span>
          <span className="w-9 text-center">Download</span>
        </div>

        <p
          className={`grid overflow-hidden px-6 text-sm text-brand-gray-medium transition-all duration-300 ease-out ${
            filteredInvoices.length === 0 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <span className="min-h-0">No invoices found.</span>
        </p>

        <div className="flex flex-col">
          {invoices.map((invoice) => {
            const isVisible = filteredInvoices.includes(invoice)
            const needsTopSpacing = isVisible && hasVisibleBefore
            if (isVisible) hasVisibleBefore = true
            return (
              <div
                key={invoice.id}
                className={`grid overflow-hidden transition-all duration-300 ease-out ${
                  isVisible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div
                  className={`flex min-h-0 items-center gap-6 transition-[padding] duration-300 ${
                    needsTopSpacing ? 'pt-3' : 'pt-0'
                  }`}
                >
                  <div className="flex flex-1 flex-col gap-1 rounded-xl border border-brand-gray-dark px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <span className="text-sm font-medium text-brand-gray-dark">{invoice.name}</span>
                    <span className="text-sm text-brand-gray-medium">{invoice.uploadDate}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownload(invoice)}
                    aria-label={`Download ${invoice.name}`}
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-purple-light text-white transition-colors hover:bg-brand-purple-medium"
                  >
                    <DownloadIcon className="h-4.5 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
