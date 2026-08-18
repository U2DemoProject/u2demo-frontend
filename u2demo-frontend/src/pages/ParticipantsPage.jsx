import { useState } from 'react'
import ParticipantsTable from '../components/ParticipantsTable.jsx'
import ParticipantDetailModal from '../components/ParticipantDetailModal.jsx'
import { participants } from '../data/mockParticipants.js'

export default function ParticipantsPage() {
  const [selectedParticipant, setSelectedParticipant] = useState(null)

  function handleDownload(invoice) {
    console.info(`Download requested for ${invoice.id} — not wired to a backend yet.`)
  }

  return (
    <div className="flex flex-col gap-6">
      <ParticipantsTable participants={participants} onView={setSelectedParticipant} />
      <ParticipantDetailModal
        participant={selectedParticipant}
        onClose={() => setSelectedParticipant(null)}
        onDownload={handleDownload}
      />
    </div>
  )
}
