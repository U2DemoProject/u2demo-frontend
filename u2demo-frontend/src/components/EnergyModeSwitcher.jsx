import individualIllustration from '../assets/individual_illustration.svg'
import communityIllustration from '../assets/community_illustration.svg'

const tabs = [
  { id: 'individual', label: 'Individual Energy' },
  { id: 'community', label: 'Community Energy' },
]

export default function EnergyModeSwitcher({ activeTab, onChange }) {
  return (
    <div
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/20 p-2 shadow-sm"
      style={{ background: 'linear-gradient(to right, #7d5aa5, #5080be)' }}
    >
      <div className="hidden shrink-0 sm:block">
        <img src={individualIllustration} alt="" className="h-14 w-auto" aria-hidden="true" />
      </div>

      <div className="flex w-full sm:w-auto">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`flex-1 cursor-pointer border-2 border-dashed px-2 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:px-6 sm:py-1.5 sm:text-lg ${
              index === 0 ? 'rounded-l-lg border-r-0' : 'rounded-r-lg border-l-0'
            } ${
              activeTab === tab.id
                ? 'border-white bg-white text-[#5b2d86]'
                : 'border-white/70 bg-transparent text-white hover:border-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="hidden shrink-0 sm:block">
        <img src={communityIllustration} alt="" className="h-14 w-auto" aria-hidden="true" />
      </div>
    </div>
  )
}
