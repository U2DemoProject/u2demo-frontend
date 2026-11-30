import { DownloadIcon } from './icons.jsx'

export default function FileRow({ name, format, date, onDownload }) {
  return (
    <div className="flex items-center gap-6">
      <div className="flex flex-1 flex-col gap-1 rounded-xl border border-brand-gray-dark px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <span className="text-sm font-medium text-brand-gray-dark">{name}</span>
        <div className="flex items-center gap-6">
          {format && <span className="text-sm text-brand-gray-medium sm:w-14">{format}</span>}
          <span className="text-sm text-brand-gray-medium">{date}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={onDownload}
        aria-label={`Download ${name}`}
        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-purple-light text-white transition-colors hover:bg-brand-purple-medium"
      >
        <DownloadIcon className="h-4.5 w-4" />
      </button>
    </div>
  )
}
