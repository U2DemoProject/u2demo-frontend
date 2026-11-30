import { useEffect, useState } from 'react'
import ParticipantsTable from '../components/ParticipantsTable.jsx'
import ParticipantDetailModal from '../components/ParticipantDetailModal.jsx'
import { getMembers } from '../api/services.js'
import { extractList, mapMember } from '../api/adapters.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function ParticipantsPage() {
  const { t } = useLanguage()
  const [participants, setParticipants] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [error, setError] = useState(null)
  const [selectedParticipant, setSelectedParticipant] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError(null)
      try {
        // Community scoping is applied by the X-Community-Id header (see api/client.js).
        const response = await getMembers({ limit: 100 })
        if (cancelled) return
        setParticipants(extractList(response).map(mapMember))
        setStatus('ready')
      } catch (err) {
        if (cancelled) return
        setError(err.message)
        setStatus('error')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (status === 'loading') {
    return (
      <div className="rounded-2xl border border-brand-gray-border bg-white p-6 text-sm text-brand-gray-medium shadow-sm">
        {t('Loading participants…')}
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 shadow-sm"
      >
        {t('Could not load participants: {error}', { error })}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <ParticipantsTable participants={participants} onView={setSelectedParticipant} />
      <ParticipantDetailModal
        participant={selectedParticipant}
        onClose={() => setSelectedParticipant(null)}
      />
    </div>
  )
}
