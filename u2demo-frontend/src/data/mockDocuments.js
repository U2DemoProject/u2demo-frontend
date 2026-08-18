function pseudoRandom(seed) {
  const x = Math.sin(seed) * 43758.5453
  return x - Math.floor(x)
}

const NAME_TEMPLATES = [
  { base: 'Community_Members', format: 'DOC' },
  { base: 'Energy_Contracts', format: 'DOC' },
  { base: 'Electricity_Agreements', format: 'PDF' },
  { base: 'Community_Assets_Inventory', format: 'XLSX' },
  { base: 'Community_Sustainability_Report', format: 'PDF' },
  { base: 'Performance_Report', format: 'PDF' },
  { base: 'Participant_Onboarding_Checklist', format: 'DOCX' },
  { base: 'Billing_Summary', format: 'XLSX' },
]

const DOCUMENT_COUNT = 36

function buildDate(index) {
  const day = String(1 + (index % 27)).padStart(2, '0')
  const month = String(1 + ((index * 3) % 12)).padStart(2, '0')
  return `${day}-${month}-2026`
}

export const documents = Array.from({ length: DOCUMENT_COUNT }, (_, i) => {
  const template = NAME_TEMPLATES[i % NAME_TEMPLATES.length]
  const suffix = i >= NAME_TEMPLATES.length ? `_${Math.floor(i / NAME_TEMPLATES.length) + 1}` : ''
  return {
    id: `document-${i + 1}`,
    fileName: `${template.base}${suffix}.${template.format.toLowerCase()}`,
    format: template.format,
    uploadDate: buildDate(Math.floor(pseudoRandom(i * 6.31 + 2) * 30) + i),
  }
})
