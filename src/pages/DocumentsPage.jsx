import { useState } from 'react'
import DocumentsListCard from '../components/DocumentsListCard.jsx'
import { UploadIcon } from '../components/icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function DocumentsPage() {
  const { t } = useLanguage()
  // No documents endpoint exists yet (all candidate routes 404), so there's
  // nothing to load — start empty and show an empty state. See INTEGRATION_NOTES.md.
  const [documents] = useState([])
  const [fileName, setFileName] = useState('')

  function handleDownload(doc) {
    console.info(`Download requested for ${doc.id} — not wired to a backend yet.`)
  }

  // Uploading isn't available yet: the API has no file/upload endpoint, so the
  // form is shown but disabled instead of adding rows that vanish on reload.
  const uploadEnabled = false

  function handleUpload(event) {
    event.preventDefault()
  }

  return (
    <div className="flex flex-col gap-6 pb-6">
      <DocumentsListCard documents={documents} onDownload={handleDownload} />

      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold text-brand-gray-dark">{t('Upload document')}</h2>
          <p className="text-sm text-brand-gray-medium">
            {t('Supported formats: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)')}
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={fileName}
            onChange={(event) => setFileName(event.target.value)}
            placeholder={t('File name')}
            disabled={!uploadEnabled}
            className="w-full rounded-lg disabled:cursor-not-allowed disabled:opacity-50 border border-brand-gray-dark px-5 py-2.5 text-sm text-brand-gray-dark outline-none placeholder:text-brand-gray-medium focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light"
          />
          <button
            type="submit"
            disabled={!uploadEnabled}
            className="flex shrink-0 cursor-pointer items-center disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand-purple-light justify-center gap-2 rounded-full bg-brand-purple-light px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium"
          >
            {t('Upload')}
            <UploadIcon className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  )
}
