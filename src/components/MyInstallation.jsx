import { useEffect, useState } from 'react'
import { resolveOwnAssets } from '../utils/meterSources.js'
import { mapInstallationAssets } from '../api/adapters.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function SolarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4" width="18" height="11" rx="1" />
      <path d="M3 8h18M3 11.5h18M9 4v11M15 4v11M8 20h8M12 15v5" />
    </svg>
  )
}

function BatteryIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="7" width="16" height="10" rx="2" />
      <path d="M21 10.5v3M6 10.5v3M9 10.5v3M12 10.5v3" />
    </svg>
  )
}

function EvIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="5" y="3" width="9" height="18" rx="2" />
      <path d="M8 7h3M8 10.5h3M14 8h3a2 2 0 0 1 2 2v4a1.5 1.5 0 0 1-3 0v-2" />
    </svg>
  )
}

function HeatPumpIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12c0-3 3-4 3-6M12 12c3 0 4 3 6 3M12 12c0 3-3 4-3 6M12 12c-3 0-4-3-6-3" />
    </svg>
  )
}

const fmtCapacity = (value, unit) => (value ? `${value} ${unit}` : '—')

const KINDS = {
  solar: { label: 'Solar PV', Icon: SolarIcon, capacity: (a) => fmtCapacity(a.ratedCapacity || a.powerKw, 'kWp') },
  battery: { label: 'Battery', Icon: BatteryIcon, capacity: (a) => fmtCapacity(a.ratedCapacity, 'kWh') },
  evCharger: { label: 'EV charger', Icon: EvIcon, capacity: (a) => fmtCapacity(a.powerKw, 'kW') },
  heatPump: { label: 'Heat pump', Icon: HeatPumpIcon, capacity: (a) => fmtCapacity(a.powerKw, 'kW') },
}

// The logged-in member's own equipment (PV / battery / EV charger / heat pump),
// with real capacities from GET /assets?owner_id=self. Renders nothing while
// loading or when the member has no equipment, so the card never shows empty.
export default function MyInstallation() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [items, setItems] = useState(null)

  useEffect(() => {
    let cancelled = false
    resolveOwnAssets(user)
      .then((assets) => {
        if (!cancelled) setItems(mapInstallationAssets(assets))
      })
      .catch(() => {
        if (!cancelled) setItems([])
      })
    return () => {
      cancelled = true
    }
  }, [user])

  if (!items || items.length === 0) return null

  return (
    <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <h3 className="text-2xl font-bold text-brand-gray-dark">{t('My installation')}</h3>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const meta = KINDS[item.kind]
          const Icon = meta.Icon
          return (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-brand-gray-border p-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gray-lighter text-brand-purple-light">
                <Icon className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-gray-dark">{t(meta.label)}</p>
                <p className="text-lg font-bold text-brand-gray-dark">{meta.capacity(item)}</p>
                <p className="truncate text-xs text-brand-gray-medium">{item.name}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
