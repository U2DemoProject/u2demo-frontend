import { useEffect, useState } from 'react'
import { getMember } from '../api/services.js'
import { mapMemberDetail } from '../api/adapters.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// The members list only carries name/role/country; contracted power and contact
// come from the per-member detail endpoint (GET /api/v1/members/{id}), fetched
// when the modal opens. Member invoices have no API endpoint, so that section
// was removed (see INTEGRATION_NOTES.md).
export default function ParticipantDetailModal({ participant, onClose }) {
  const { t } = useLanguage()
  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!participant) {
      setDetail(null)
      return
    }
    let cancelled = false
    setLoading(true)
    setDetail(null)
    getMember(participant.id)
      .then((res) => {
        if (!cancelled) setDetail(mapMemberDetail(res))
      })
      .catch(() => {
        if (!cancelled) setDetail(null)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [participant])

  if (!participant) return null

  const power = detail ? `${detail.contractedPowerKva.toFixed(2)} kVA` : loading ? t('Loading…') : '—'
  const contact = detail?.contact ?? (loading ? t('Loading…') : '—')

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="app-scroll max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-8 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="hidden gap-4 px-6 pb-2 text-xs font-semibold uppercase tracking-wide text-brand-gray-medium sm:grid sm:grid-cols-5 sm:text-center">
          <span>{t('Name')}</span>
          <span>{t('Country')}</span>
          <span>{t('Role')}</span>
          <span>{t('Contracted Power')}</span>
          <span>{t('Contact')}</span>
        </div>

        <div className="overflow-hidden rounded-xl bg-brand-purple-medium px-6 py-4 text-white">
          <div className="flex flex-col gap-1 sm:grid sm:grid-cols-5 sm:items-center sm:gap-4 sm:text-center">
            <span className="font-semibold">{participant.name}</span>
            <span className="text-sm">{participant.country}</span>
            <span className="text-sm">{t(participant.role)}</span>
            <span className="text-sm">{power}</span>
            <span className="text-sm break-all">{contact}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mx-auto mt-6 block cursor-pointer rounded-full border-2 border-brand-purple-light px-10 py-2.5 text-sm font-semibold text-brand-purple-light transition-colors hover:bg-brand-purple-light/10"
        >
          {t('Back')}
        </button>
      </div>
    </div>
  )
}
