import { useState } from 'react'
import IndicatorCarousel from '../components/IndicatorCarousel.jsx'
import IndicatorCard from '../components/IndicatorCard.jsx'
import ChartCard from '../components/ChartCard.jsx'
import EnergyModeSwitcher from '../components/EnergyModeSwitcher.jsx'

const indicatorsByTab = {
  individual: [
    {
      title: 'Savings',
      since: '01/01/2026',
      metrics: [
        {
          text: '7.5€ | 15 kWh',
          description: 'From energy received from the community',
          color: 'blue',
        },
        {
          text: '2.5€ | 15 kWh',
          description: 'From energy shared with the community',
          color: 'purple',
        },
      ],
    },
    {
      title: 'Sustainability',
      since: '01/01/2026',
      metrics: [
        {
          text: '3.2 kg CO₂',
          description: 'You have already avoided 3.2 kg of CO₂',
          color: 'blue',
        },
        {
          text: '65% RE',
          description: "You're using 65% renewable energy",
          color: 'purple',
        },
      ],
    },
    {
      title: 'Justice',
      since: '01/01/2026',
      metrics: [
        {
          text: '0.82 JFI',
          description: "You are operating with high fairness (Jain's Fairness Index)",
          color: 'blue',
        },
        {
          text: '0.18 Gini',
          description: 'Low inequality detected (Gini Coefficient)',
          color: 'purple',
        },
      ],
    },
  ],
  community: [
    {
      title: 'Savings',
      since: '01/01/2026',
      metrics: [
        {
          text: '500€ | 1500 kWh',
          description: 'Total energy exchanged within the community',
          color: 'blue',
        },
        {
          text: '250€ | 750 kWh',
          description: 'Net value generated through energy sharing in the community',
          color: 'purple',
        },
      ],
    },
    {
      title: 'Sustainability',
      since: '01/01/2026',
      metrics: [
        {
          text: '160 kg CO₂',
          description: 'The community already avoided 160 kg of CO₂',
          color: 'blue',
        },
        {
          text: '65% RE',
          description: 'The community is using 65% renewable energy',
          color: 'purple',
        },
      ],
    },
    {
      title: 'Justice',
      since: '01/01/2026',
      metrics: [
        {
          text: '0.78 JFI',
          description: "The community is operating with high fairness (Jain's Fairness Index)",
          color: 'blue',
        },
        {
          text: '0.13 Gini',
          description: 'Low inequality detected (Gini Coefficient)',
          color: 'purple',
        },
      ],
    },
  ],
}

// Chart data is generated on the fly for whatever date range is picked (see
// ChartCard + utils/mockEnergyData.js) — this just defines each tab's profile.
const chartProfileByTab = {
  individual: {
    scale: 1,
    seed: 11,
    consumptionLabel: 'Your Consumption',
    productionLabel: 'Your Production',
  },
  community: {
    scale: 3.4,
    seed: 21,
    consumptionLabel: 'Community Consumption',
    productionLabel: 'Community Production',
  },
}

const tabOrder = ['individual', 'community']

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('individual')
  const [slideDirection, setSlideDirection] = useState('right')

  function handleTabChange(nextTab) {
    setSlideDirection(tabOrder.indexOf(nextTab) > tabOrder.indexOf(activeTab) ? 'right' : 'left')
    setActiveTab(nextTab)
  }

  return (
    <div className="flex h-full min-w-0 flex-col">
      <EnergyModeSwitcher activeTab={activeTab} onChange={handleTabChange} />

      <div
        key={activeTab}
        className="flex min-h-0 min-w-0 flex-1 flex-col"
        style={{
          animation: `${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'} 0.3s ease-out`,
        }}
      >
        <div className="mt-6 min-w-0">
          <IndicatorCarousel>
            {indicatorsByTab[activeTab].map((card) => (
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
          <ChartCard title="Consumption and production" profile={chartProfileByTab[activeTab]} />
        </div>
      </div>
    </div>
  )
}
