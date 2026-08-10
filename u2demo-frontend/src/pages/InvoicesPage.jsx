import { useState } from 'react'

const invoices = [
  { id: 'inv-2026-06', name: 'Invoice - June 2026' },
  { id: 'inv-2026-05', name: 'Invoice - May 2026' },
  { id: 'inv-2026-04', name: 'Invoice - April 2026' },
  { id: 'inv-2026-03', name: 'Invoice - March 2026' },
  { id: 'inv-2026-02', name: 'Invoice - February 2026' },
  { id: 'inv-2026-01', name: 'Invoice - January 2026' },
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

  const filteredInvoices = invoices.filter((invoice) =>
    invoice.name.toLowerCase().includes(appliedQuery.toLowerCase()),
  )

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Invoices</h1>

      <form onSubmit={handleSearch} className="mt-6 flex gap-2">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search invoices…"
          className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
        >
          Search
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-3">
        {filteredInvoices.length === 0 ? (
          <p className="text-sm text-gray-500">No invoices found.</p>
        ) : (
          filteredInvoices.map((invoice) => (
            <div
              key={invoice.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-4 shadow-sm"
            >
              <span className="text-sm font-medium text-gray-900">{invoice.name}</span>
              <button
                type="button"
                onClick={() => handleDownload(invoice)}
                className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Download
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
