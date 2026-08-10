const tips = [
  {
    title: 'Shift heavy appliances to off-peak hours',
    description:
      'Run washing machines, dishwashers and dryers outside peak demand hours to reduce strain on the grid and lower your costs.',
  },
  {
    title: 'Unplug devices on standby',
    description:
      'Chargers, TVs and game consoles draw power even when off. Unplugging them or using a power strip can cut phantom load.',
  },
  {
    title: 'Switch to LED lighting',
    description:
      'LED bulbs use up to 80% less energy than incandescent bulbs and last much longer, reducing both consumption and waste.',
  },
  {
    title: 'Set your thermostat a few degrees lower in winter',
    description:
      'Lowering your heating by just 1-2°C can noticeably cut energy use without a meaningful loss of comfort.',
  },
  {
    title: 'Seal draughts around doors and windows',
    description:
      'Draught-proofing keeps warm air in during winter and cool air in during summer, reducing heating and cooling demand.',
  },
  {
    title: 'Use natural light when possible',
    description:
      'Arrange workspaces near windows and rely on daylight instead of artificial lighting during the day.',
  },
  {
    title: 'Batch your cooking',
    description:
      'Ovens and stovetops are more efficient when used for larger batches rather than repeatedly heating up for small meals.',
  },
  {
    title: 'Maintain your appliances',
    description:
      'Clean filters, coils and vents on fridges, air conditioners and dryers so they don’t have to work harder than necessary.',
  },
  {
    title: 'Monitor your usage patterns',
    description:
      'Reviewing your consumption regularly helps you spot unusual spikes and understand which habits make the biggest difference.',
  },
  {
    title: 'Share community resources when available',
    description:
      'If you’re part of a community energy scheme, coordinating usage with neighbours can improve overall efficiency and savings.',
  },
]

export default function EducationalTipsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Educational Tips</h1>
      <p className="mt-1 text-sm text-gray-500">
        A collection of tips to help you build good energy habits.
      </p>

      <div className="mt-6 flex flex-col gap-4">
        {tips.map((tip) => (
          <div
            key={tip.title}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-sm font-medium text-gray-900">{tip.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{tip.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
