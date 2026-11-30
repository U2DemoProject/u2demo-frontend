import TipIllustration from '../components/TipIllustration.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const tips = [
  {
    title: 'Understand your energy flow',
    description:
      'Knowing when and how your energy is produced and consumed helps you make more conscious decisions. Check your daily energy dashboard to identify when you produce more than you consume and use that insight to improve your behaviour within the community. Try shifting flexible usage like washing machines or charging devices to those peak production periods to maximise self-consumption and reduce dependency on the grid.',
    variant: 'pie',
  },
  {
    title: 'Use energy when it is cleanest',
    description:
      'Energy impact is not only about how much you use but also when you use it. Try to run high consumption activities during periods when renewable energy is more available in the community. This helps reduce CO₂ emissions and increases the overall efficiency of the system.',
    variant: 'globe',
  },
  {
    title: 'Increase your self consumption',
    description:
      'The more energy you use directly from your own production, the more efficient your participation becomes. Monitor your production versus consumption and try to align your usage with your own energy generation instead of exporting too much to the grid.',
    variant: 'house',
  },
  {
    title: 'Shift heavy appliances to off-peak hours',
    description:
      'Run washing machines, dishwashers and dryers outside peak demand hours to reduce strain on the grid and lower your costs.',
    variant: 'bulb',
  },
  {
    title: 'Unplug devices on standby',
    description:
      'Chargers, TVs and game consoles draw power even when off. Unplugging them or using a power strip can cut phantom load.',
    variant: 'gauge',
  },
  {
    title: 'Switch to LED lighting',
    description:
      'LED bulbs use up to 80% less energy than incandescent bulbs and last much longer, reducing both consumption and waste.',
    variant: 'bulb',
  },
  {
    title: 'Set your thermostat a few degrees lower in winter',
    description:
      'Lowering your heating by just 1-2°C can noticeably cut energy use without a meaningful loss of comfort.',
    variant: 'gauge',
  },
  {
    title: 'Seal draughts around doors and windows',
    description:
      'Draught-proofing keeps warm air in during winter and cool air in during summer, reducing heating and cooling demand.',
    variant: 'house',
  },
  {
    title: 'Monitor your usage patterns',
    description:
      'Reviewing your consumption regularly helps you spot unusual spikes and understand which habits make the biggest difference.',
    variant: 'pie',
  },
  {
    title: 'Share community resources when available',
    description:
      'If you’re part of a community energy scheme, coordinating usage with neighbours can improve overall efficiency and savings.',
    variant: 'globe',
  },
]

export default function EducationalTipsPage() {
  const { t } = useLanguage()
  return (
    <div className="flex flex-col gap-4">
      {tips.map((tip) => (
        <div
          key={tip.title}
          className="flex flex-col items-start gap-4 rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:gap-8 sm:p-8"
        >
          <TipIllustration variant={tip.variant} />
          <div>
            <h3 className="text-2xl font-bold text-brand-gray-dark sm:text-3xl">{t(tip.title)}</h3>
            <p className="mt-4 text-base text-brand-gray-dark sm:text-lg">{t(tip.description)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
