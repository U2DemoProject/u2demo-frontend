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

const chartLabels = Array.from({ length: 13 }, (_, i) => String(i).padStart(2, '0'))

const chartSeriesByTab = {
  individual: {
    labels: chartLabels,
    consumption: {
      label: 'Your Consumption',
      data: [1000, 2000, 1000, 4700, 3300, 4300, 3100, 4700, 1600, 2000, 1700, 4700, 1600],
    },
    production: {
      label: 'Your Production',
      data: [2200, 1600, 1300, 700, 1700, 2000, 1300, 1300, 2600, 1900, 2000, 1200, 2700],
    },
  },
  community: {
    labels: chartLabels,
    consumption: {
      label: 'Community Consumption',
      data: [3000, 6000, 3000, 14100, 9900, 12900, 9300, 14100, 4800, 3000, 5100, 14100, 4800],
    },
    production: {
      label: 'Community Production',
      data: [6600, 4800, 3900, 2100, 5100, 6000, 3900, 3900, 7800, 5700, 6000, 3600, 8100],
    },
  },
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('individual')

  return (
    <div className="flex h-full min-w-0 flex-col">
      <EnergyModeSwitcher activeTab={activeTab} onChange={setActiveTab} />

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
        <ChartCard title="Consumption and production" series={chartSeriesByTab[activeTab]} />
      </div>
    </div>
  )
}
