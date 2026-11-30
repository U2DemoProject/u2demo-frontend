import IndicatorCarousel from '../components/IndicatorCarousel.jsx'
import IndicatorCard from '../components/IndicatorCard.jsx'
import ManagerConsumptionChart from '../components/ManagerConsumptionChart.jsx'
import communityIllustration from '../assets/community_illustration.svg'
import { useEffect, useState } from 'react'
import { placeholderIndicatorsByTab } from '../data/kpiPlaceholders.js'
import { getCommunity } from '../api/services.js'
import { mapCommunity } from '../api/adapters.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { fetchKpiIndicators } from '../utils/kpiData.js'
import { resolveParticipantsWithData } from '../utils/meterSources.js'

export default function OverviewPage() {
  const { t } = useLanguage()
  const { user } = useAuth()

  // Real community (for the header name) from GET /communities/{id}.
  const [community, setCommunity] = useState(null)
  useEffect(() => {
    let cancelled = false
    if (!user?.communityId) return undefined
    getCommunity(user.communityId)
      .then((res) => {
        if (!cancelled) setCommunity(mapCommunity(res))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [user?.communityId])

  // KPI indicators from the Benefit Allocation algorithm when available; until
  // the API exposes a result, this stays null and the cards show placeholders.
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

  // Only members that actually have meter data can be offered in the chart's
  // per-participant selector — so even in production you can't pick an empty one.
  const [participants, setParticipants] = useState([])
  useEffect(() => {
    let cancelled = false
    resolveParticipantsWithData().then((list) => {
      if (!cancelled) setParticipants(list)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const indicatorCards = liveKpis ?? placeholderIndicatorsByTab.community
  const kpisPending = !liveKpis

  return (
    <div className="flex min-w-0 flex-col">
      <div
        className="flex w-full flex-wrap items-center justify-evenly gap-6 rounded-2xl px-6 py-5 shadow-sm sm:flex-nowrap"
        style={{ background: 'linear-gradient(to right, #8159a4, #4b8cc6)' }}
      >
        <h1 className="text-xl font-bold text-white sm:text-2xl">{community?.name ?? ''}</h1>
        <img
          src={communityIllustration}
          alt=""
          className="-my-4 h-20 w-auto sm:-my-6 sm:h-24 lg:-my-8 lg:h-28"
          aria-hidden="true"
        />
        <p className="text-right text-base font-semibold text-white sm:text-lg">
          {t('Empowering Citizens through Energy Sharing')}
        </p>
      </div>

      <div className="mt-6 min-h-0 min-w-0 flex-1">
        <ManagerConsumptionChart title="Consumption and production" participants={participants} />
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
  )
}
