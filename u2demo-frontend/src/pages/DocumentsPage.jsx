import { useState } from 'react'
import DocumentsListCard from '../components/DocumentsListCard.jsx'
import { UploadIcon } from '../components/icons.jsx'
import { documents as initialDocuments } from '../data/mockDocuments.js'

function formatToday() {
  const now = new Date()
  const day = String(now.getDate()).padStart(2, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `${day}-${month}-${now.getFullYear()}`
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(initialDocuments)
  const [fileName, setFileName] = useState('')

  function handleDownload(doc) {
    console.info(`Download requested for ${doc.id} — not wired to a backend yet.`)
  }

  function handleUpload(event) {
    event.preventDefault()
    const trimmed = fileName.trim()
    if (!trimmed) return
    const format = trimmed.includes('.') ? trimmed.split('.').pop().toUpperCase() : 'PDF'
    setDocuments((prev) => [
      { id: `document-upload-${prev.length + 1}`, fileName: trimmed, format, uploadDate: formatToday() },
      ...prev,
    ])
    setFileName('')
  }

  return (
    <div className="flex flex-col gap-6 pb-6">
      <DocumentsListCard documents={documents} onDownload={handleDownload} />

      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold text-brand-gray-dark">Upload document</h2>
          <p className="text-sm text-brand-gray-medium">
            Supported formats: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={fileName}
            onChange={(event) => setFileName(event.target.value)}
            placeholder="File name"
            className="w-full rounded-lg border border-brand-gray-dark px-5 py-2.5 text-sm text-brand-gray-dark outline-none placeholder:text-brand-gray-medium focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light"
          />
          <button
            type="submit"
            className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-purple-light px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium"
          >
            Upload
            <UploadIcon className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  )
}
