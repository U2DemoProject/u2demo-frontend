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
  const [appliedQuery, setAppliedQuery] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    setAppliedQuery(query.trim())
  }

  function handleDownload(invoice) {
    console.info(`Download requested for ${invoice.id} — not wired to a backend yet.`)
  }

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.name.toLowerCase().includes(appliedQuery.toLowerCase()) ||
      invoice.uploadDate.includes(appliedQuery),
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Search invoice</h2>
        <form onSubmit={handleSearch} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or date"
            className="w-full rounded-full border border-gray-200 px-5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#7d5aa5] focus:ring-1 focus:ring-[#7d5aa5]"
          />
          <button
            type="submit"
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#5b2d86] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4a2470]"
          >
            Search
            <SearchIcon className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="hidden items-center gap-4 px-6 pb-3 text-xs font-semibold uppercase tracking-wide text-gray-400 sm:flex">
          <span className="flex-1">File name</span>
          <span>Upload date</span>
          <span className="w-9 text-center">Download</span>
        </div>

        <div className="flex flex-col gap-3">
          {filteredInvoices.length === 0 ? (
            <p className="px-6 text-sm text-gray-500">No invoices found.</p>
          ) : (
            filteredInvoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center gap-4">
                <div className="flex flex-1 flex-col gap-1 rounded-xl border border-gray-200 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="text-sm font-medium text-gray-900">{invoice.name}</span>
                  <span className="text-sm text-gray-500">{invoice.uploadDate}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload(invoice)}
                  aria-label={`Download ${invoice.name}`}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#5b2d86] text-white transition-colors hover:bg-[#4a2470]"
                >
                  <DownloadIcon className="h-4.5 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
