import { useEffect, useState } from 'react'
import IndicatorCarousel from '../components/IndicatorCarousel.jsx'
import IndicatorCard from '../components/IndicatorCard.jsx'
import ChartCard from '../components/ChartCard.jsx'
import EnergyModeSwitcher from '../components/EnergyModeSwitcher.jsx'
import MyInstallation from '../components/MyInstallation.jsx'
import { resolveCommunityMeterIds, resolveOwnMeterIds } from '../utils/meterSources.js'
import { fetchKpiIndicators } from '../utils/kpiData.js'
import { placeholderIndicatorsByTab } from '../data/kpiPlaceholders.js'
import { useAuth } from '../context/AuthContext.jsx'

// KPI indicators: real values come from the Benefit Allocation algorithm when the
// API exposes them (fetchKpiIndicators). Until then the cards show placeholders
// (— values, no fabricated numbers). See data/kpiPlaceholders.js.

// Per-tab series labels passed to the chart (the data itself is real, from the
// resolved meters — see ChartCard).
const chartProfileByTab = {
  individual: {
    consumptionLabel: 'Your Consumption',
    productionLabel: 'Your Production',
  },
  community: {
    consumptionLabel: 'Community Consumption',
    productionLabel: 'Community Production',
  },
}

const tabOrder = ['individual', 'community']

export default function HomePage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('individual')
  const [slideDirection, setSlideDirection] = useState('right')

  // Two real data sources for the chart (see utils/meterSources.js):
  //   • individual = the logged-in member's own meter(s), via their assets
  //   • community  = the sum of all the members' meters
  // Both are derived from assets (ownerID → meterID), not the polluted /meters list.
  const [individualMeterIds, setIndividualMeterIds] = useState(null)
  const [communityMeterIds, setCommunityMeterIds] = useState(null)
  const [meterLoading, setMeterLoading] = useState(true)
  useEffect(() => {
    let cancelled = false
    Promise.all([resolveOwnMeterIds(user), resolveCommunityMeterIds()])
      .then(([own, community]) => {
        if (cancelled) return
        setIndividualMeterIds(own)
        setCommunityMeterIds(community)
      })
      .finally(() => {
        if (!cancelled) setMeterLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [user])

  const meterIds = (activeTab === 'individual' ? individualMeterIds : communityMeterIds) ?? []

  // KPI indicators from the Benefit Allocation algorithm when available; until
  // the API exposes a result, this stays null and the cards show sample data.
  const [liveKpis, setLiveKpis] = useState(null)
  useEffect(() => {
    let cancelled = false
    fetchKpiIndicators().then((cards) => {
      if (!cancelled) setLiveKpis(cards)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const indicatorCards = liveKpis ?? placeholderIndicatorsByTab[activeTab]
  const kpisPending = !liveKpis

  function handleTabChange(nextTab) {
    setSlideDirection(tabOrder.indexOf(nextTab) > tabOrder.indexOf(activeTab) ? 'right' : 'left')
    setActiveTab(nextTab)
  }

  return (
    <div className="flex min-w-0 flex-col">
      <EnergyModeSwitcher activeTab={activeTab} onChange={handleTabChange} />

      <div
        key={activeTab}
        className="flex min-h-0 min-w-0 flex-1 flex-col"
        style={{
          animation: `${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'} 0.3s ease-out`,
        }}
      >
        <div className="mt-6 min-h-0 min-w-0 flex-1">
          <ChartCard
            title="Consumption and production"
            profile={chartProfileByTab[activeTab]}
            meterIds={meterIds}
            meterLoading={meterLoading}
          />
        </div>

        <div className="mt-6 min-w-0">
          <IndicatorCarousel>
            {indicatorCards.map((card) => (
              <IndicatorCard
                key={card.title}
                title={card.title}
                since={card.since}
                metrics={card.metrics}
                pending={kpisPending}
              />
            ))}
          </IndicatorCarousel>
        </div>
      </div>

      <div className="mt-6 min-w-0">
        <MyInstallation />
      </div>
    </div>
  )
}
