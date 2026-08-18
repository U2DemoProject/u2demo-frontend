export const communityInfo = {
  country: 'Portugal',
  name: 'Portugal Energy Community',
  startDate: '10-10-2025',
  participants: 248,
}

export const installedAssets = {
  solarSystems: { count: 124, capacity: '1.84 MWp' },
  batterySystems: { count: 46, capacity: '765 kWh' },
  evChargers: 58,
  heatPumps: 66,
}

export const managerProfile = {
  name: 'Vítor Vitória',
  email: 'vitor.vitoria@gmail.com',
  phone: '+351 912345678',
  role: 'GEMS',
}

export const overviewIndicators = [
  {
    title: 'Savings',
    since: '01/01/2026',
    metrics: [
      {
        text: '750€ | 150 kWh',
        description: 'Savings from community energy consumption',
        color: 'blue',
      },
      {
        text: '250€ | 150 kWh',
        description: 'Revenue from community energy sharing',
        color: 'purple',
      },
    ],
  },
  {
    title: 'Sustainability',
    since: '01/01/2026',
    metrics: [
      {
        text: '250 kg CO₂',
        description: 'The community has already avoided 250 kg of CO₂',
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
        text: '0.82 JFI',
        description: "The community is operating with high fairness (Jain's Fairness Index)",
        color: 'blue',
      },
      {
        text: '0.18 Gini',
        description: 'Low inequality across the community (Gini Coefficient)',
        color: 'purple',
      },
    ],
  },
]
