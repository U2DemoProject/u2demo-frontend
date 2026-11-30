// Indicator cards shown until the Benefit Allocation algorithm provides real
// KPIs (see utils/kpiData.js). The structure is real — titles and metric labels
// tell the user what each indicator measures — but every VALUE is a placeholder
// (—), so nothing is fabricated. No `since` date either (it would be made up).
//
// The info tooltips (JFI / Gini) explain the metric itself, not any data, so they
// stay. Once real KPIs arrive, these are replaced wholesale by the live cards.
const DASH = '—'

const JFI_INFO =
  'Jain’s Fairness Index (JFI) measures the equality of energy allocation among participants, ranging from 0 to 1. Values closer to 1 indicate a more equal distribution.'
const GINI_INFO =
  'Gini coefficient measures inequality in energy allocation, ranging from 0 to 1. A value of 0 represents perfect equality, while higher values indicate greater inequality.'

// Gauge gradients: JFI runs grey → blue (more fairness), Gini purple → grey
// (more inequality). Both are 0–1 scales; `value: null` means no marker yet.
const JFI_GRADIENT = 'linear-gradient(to right, #d1d5db, #4b8cc6)'
const GINI_GRADIENT = 'linear-gradient(to right, #8159a4, #d1d5db)'

function sustainability() {
  return {
    title: 'Sustainability',
    metrics: [
      { text: DASH, description: 'CO₂ avoided', color: 'blue' },
      { text: DASH, description: 'Renewable energy used', color: 'purple' },
    ],
  }
}

function justice() {
  return {
    title: 'Justice',
    metrics: [
      {
        text: DASH,
        info: JFI_INFO,
        color: 'blue',
        gauge: {
          value: null,
          gradient: JFI_GRADIENT,
          minLabel: 'Less fairness',
          maxLabel: 'More fairness',
          markerPosition: 'top',
        },
      },
      {
        text: DASH,
        info: GINI_INFO,
        color: 'purple',
        gauge: {
          value: null,
          gradient: GINI_GRADIENT,
          minLabel: 'Low inequality',
          maxLabel: 'High inequality',
          markerPosition: 'bottom',
        },
      },
    ],
  }
}

export const placeholderIndicatorsByTab = {
  individual: [
    {
      title: 'Savings',
      metrics: [
        { text: DASH, description: 'From energy received from the community', color: 'blue' },
        { text: DASH, description: 'From energy shared with the community', color: 'purple' },
      ],
    },
    sustainability(),
    justice(),
  ],
  community: [
    {
      title: 'Savings',
      metrics: [
        { text: DASH, description: 'Total energy exchanged within the community', color: 'blue' },
        {
          text: DASH,
          description: 'Net value generated through energy sharing in the community',
          color: 'purple',
        },
      ],
    },
    sustainability(),
    justice(),
  ],
}
