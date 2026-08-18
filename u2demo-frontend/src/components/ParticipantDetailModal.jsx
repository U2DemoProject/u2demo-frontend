import FileRow from './FileRow.jsx'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function buildInvoicesForParticipant(participant) {
  const count = Math.min(participant.invoiceCount, 24)
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(2026, 6 - i, 20)
    const monthName = MONTH_NAMES[date.getMonth()]
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    return {
      id: `${participant.id}-invoice-${i}`,
      name: i === 0 ? `Invoice_${monthName}.PDF` : `Invoice_${monthName}_${date.getFullYear()}.PDF`,
      uploadDate: `${day}-${month}-${date.getFullYear()}`,
    }
  })
}

export default function ParticipantDetailModal({ participant, onClose, onDownload }) {
  if (!participant) return null

  const invoices = buildInvoicesForParticipant(participant)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="app-scroll max-h-[85vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white p-8 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="hidden gap-4 px-6 pb-2 text-xs font-semibold uppercase tracking-wide text-brand-gray-medium sm:grid sm:grid-cols-5 sm:text-center">
          <span>Name</span>
          <span>Point of delivery code</span>
          <span>Role</span>
          <span>Supplier</span>
          <span>Contracted Power</span>
        </div>

        <div className="overflow-hidden rounded-xl bg-brand-purple-medium px-6 py-4 text-white">
          <div className="flex flex-col gap-1 sm:grid sm:grid-cols-5 sm:items-center sm:gap-4 sm:text-center">
            <span className="font-semibold">{participant.name}</span>
            <span className="text-sm break-all">{participant.deliveryCode}</span>
            <span className="text-sm">{participant.role}</span>
            <span className="text-sm">{participant.supplier}</span>
            <span className="text-sm">{participant.contractedPowerKva.toFixed(2)} kVA</span>
          </div>
        </div>

        <h3 className="mt-6 text-lg font-bold text-brand-gray-dark">Invoices</h3>
        <div className="mt-3 flex flex-col gap-3">
          {invoices.map((invoice) => (
            <FileRow
              key={invoice.id}
              name={invoice.name}
              date={invoice.uploadDate}
              onDownload={() => onDownload?.(invoice)}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mx-auto mt-6 block cursor-pointer rounded-full border-2 border-brand-purple-light px-10 py-2.5 text-sm font-semibold text-brand-purple-light transition-colors hover:bg-brand-purple-light/10"
        >
          Back
        </button>
      </div>
    </div>
  )
}
