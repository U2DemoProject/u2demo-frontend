import { useState } from 'react'
import IndicatorCarousel from '../components/IndicatorCarousel.jsx'
import IndicatorCard from '../components/IndicatorCard.jsx'
import ChartCard from '../components/ChartCard.jsx'

const tabs = [
  { id: 'individual', label: 'Individual Energy' },
  { id: 'community', label: 'Community Energy' },
]

const indicatorsByTab = {
  individual: [
    {
      title: 'Savings',
      metrics: [
        { label: 'Money saved', value: '128', unit: '€' },
        { label: 'Energy saved', value: '340', unit: 'kWh' },
      ],
    },
    {
      title: 'Sustainability',
      metrics: [{ label: 'CO₂ avoided', value: '210', unit: 'kgCO₂' }],
    },
    {
      title: 'Justice',
      metrics: [
        { label: 'Fairness', value: '0.82', unit: 'JFI' },
        { label: 'Inequality', value: '0.34', unit: 'Gini' },
      ],
    },
  ],
  community: [
    {
      title: 'Savings',
      metrics: [
        { label: 'Money saved', value: '4,920', unit: '€' },
        { label: 'Energy saved', value: '12,450', unit: 'kWh' },
      ],
    },
    {
      title: 'Sustainability',
      metrics: [{ label: 'CO₂ avoided', value: '7,680', unit: 'kgCO₂' }],
    },
    {
      title: 'Justice',
      metrics: [
        { label: 'Fairness', value: '0.76', unit: 'JFI' },
        { label: 'Inequality', value: '0.41', unit: 'Gini' },
      ],
    },
  ],
}

const chartDataByTab = {
  individual: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Energy consumption (kWh)',
        data: [12, 9, 14, 11, 16, 10, 8],
        borderColor: '#4f46e5',
        backgroundColor: '#4f46e5',
        tension: 0.3,
      },
    ],
  },
  community: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Energy consumption (kWh)',
        data: [420, 390, 450, 410, 480, 360, 300],
        borderColor: '#4f46e5',
        backgroundColor: '#4f46e5',
        tension: 0.3,
      },
    ],
  },
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('individual')

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-1 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-6">
        <IndicatorCarousel>
          {indicatorsByTab[activeTab].map((card) => (
            <IndicatorCard key={card.title} title={card.title} metrics={card.metrics} />
          ))}
        </IndicatorCarousel>
      </div>

      <div className="mt-6 min-h-0 flex-1">
        <ChartCard title="Energy consumption" data={chartDataByTab[activeTab]} />
      </div>
    </div>
  )
}
