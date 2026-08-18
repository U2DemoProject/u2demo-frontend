import { useState } from 'react'
import { EyeIcon, SearchIcon } from './icons.jsx'
import Pagination from './Pagination.jsx'

const PAGE_SIZE = 10

export default function ParticipantsTable({ participants, onView }) {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  function handleQueryChange(value) {
    setQuery(value)
    setPage(1)
  }

  const trimmedQuery = query.trim().toLowerCase()
  const filtered = participants.filter(
    (participant) =>
      participant.name.toLowerCase().includes(trimmedQuery) ||
      participant.deliveryCode.toLowerCase().includes(trimmedQuery) ||
      participant.role.toLowerCase().includes(trimmedQuery),
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <>
      <div className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-brand-gray-dark">Search participant</h2>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full">
            <input
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Search by name, point of delivery code or role"
              className="w-full rounded-lg border border-brand-gray-dark px-5 py-2.5 pr-12 text-sm text-brand-gray-dark outline-none placeholder:text-brand-gray-medium focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light sm:pr-5"
            />
            <SearchIcon className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-brand-gray-medium sm:hidden" />
          </div>
          <button
            type="button"
            className="hidden shrink-0 cursor-pointer items-center gap-2 rounded-full bg-brand-purple-light px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium sm:flex"
          >
            Search
            <SearchIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <div className="hidden gap-4 px-6 pb-3 text-xs font-semibold uppercase tracking-wide text-brand-gray-dark md:grid md:grid-cols-[1.6fr_1.4fr_0.8fr_0.9fr_0.9fr_0.6fr_2.25rem]">
          <span>Name</span>
          <span>Point of delivery code</span>
          <span className="text-center">Role</span>
          <span>Supplier</span>
          <span className="text-center">Contracted Power</span>
          <span className="text-center">Invoices</span>
          <span aria-hidden="true"></span>
        </div>

        {pageItems.length === 0 ? (
          <p className="px-6 text-sm text-brand-gray-medium">No participants found.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {pageItems.map((participant) => (
              <div
                key={participant.id}
                className="flex flex-col gap-2 rounded-xl border border-brand-gray-dark px-6 py-3.5 md:grid md:grid-cols-[1.6fr_1.4fr_0.8fr_0.9fr_0.9fr_0.6fr_2.25rem] md:items-center md:gap-4"
              >
                <span className="text-sm font-medium text-brand-gray-dark">
                  {participant.name}
                </span>
                <span className="text-sm text-brand-gray-medium">{participant.deliveryCode}</span>
                <span className="text-sm text-brand-gray-medium md:text-center">
                  {participant.role}
                </span>
                <span className="text-sm text-brand-gray-medium">{participant.supplier}</span>
                <span className="text-sm text-brand-gray-medium md:text-center">
                  {participant.contractedPowerKva.toFixed(2)} kVA
                </span>
                <span className="text-sm text-brand-gray-medium md:text-center">
                  {participant.invoiceCount}
                </span>
                <button
                  type="button"
                  onClick={() => onView(participant)}
                  aria-label={`View ${participant.name}`}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center self-end rounded-full text-brand-purple-light transition-colors hover:bg-brand-gray-lighter md:justify-self-center md:self-auto"
                >
                  <EyeIcon className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        )}

        <Pagination page={currentPage} pageCount={pageCount} onChange={setPage} />
      </div>
    </>
  )
}
