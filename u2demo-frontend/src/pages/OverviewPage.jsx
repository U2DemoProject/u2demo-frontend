import IndicatorCarousel from '../components/IndicatorCarousel.jsx'
import IndicatorCard from '../components/IndicatorCard.jsx'
import ManagerConsumptionChart from '../components/ManagerConsumptionChart.jsx'
import communityIllustration from '../assets/community_illustration.svg'
import { communityInfo, overviewIndicators } from '../data/mockCommunity.js'
import { participants } from '../data/mockParticipants.js'

export default function OverviewPage() {
  return (
    <div className="flex min-w-0 flex-col">
      <div
        className="flex w-full flex-wrap items-center justify-evenly gap-6 rounded-2xl px-6 py-5 shadow-sm sm:flex-nowrap"
        style={{ background: 'linear-gradient(to right, #8159a4, #4b8cc6)' }}
      >
        <h1 className="text-xl font-bold text-white sm:text-2xl">{communityInfo.name}</h1>
        <img
          src={communityIllustration}
          alt=""
          className="-my-4 h-20 w-auto sm:-my-6 sm:h-24 lg:-my-8 lg:h-28"
          aria-hidden="true"
        />
        <p className="text-right text-base font-semibold text-white sm:text-lg">
          Empowering Citizens through Energy Sharing
        </p>
      </div>

      <div className="mt-6 min-w-0">
        <IndicatorCarousel>
          {overviewIndicators.map((card) => (
            <IndicatorCard
              key={card.title}
              title={card.title}
              since={card.since}
              metrics={card.metrics}
            />
          ))}
        </IndicatorCarousel>
      </div>

      <div className="mt-6 min-h-0 min-w-0 flex-1">
        <ManagerConsumptionChart title="Consumption and production" participants={participants} />
      </div>
    </div>
  )
}
