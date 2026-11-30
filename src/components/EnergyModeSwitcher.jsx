import { useLayoutEffect, useRef, useState } from 'react'
import individualIllustration from '../assets/individual_illustration.svg'
import communityIllustration from '../assets/community_illustration.svg'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const tabs = [
  { id: 'individual', label: 'Individual Energy' },
  { id: 'community', label: 'Community Energy' },
]

export default function EnergyModeSwitcher({ activeTab, onChange }) {
  const { t } = useLanguage()
  const containerRef = useRef(null)
  const buttonRefs = useRef({})
  const [thumbStyle, setThumbStyle] = useState(null)

  useLayoutEffect(() => {
    function measure() {
      const container = containerRef.current
      const activeButton = buttonRefs.current[activeTab]
      if (!container || !activeButton) return
      const containerRect = container.getBoundingClientRect()
      const buttonRect = activeButton.getBoundingClientRect()
      setThumbStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      })
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [activeTab])

  return (
    <div
      className="flex w-full items-center gap-4 rounded-2xl border border-white/20 px-2 py-3 shadow-sm sm:gap-8"
      style={{ background: 'linear-gradient(to right, #8159a4, #4b8cc6)' }}
    >
      <div className="hidden sm:flex sm:flex-1 sm:justify-center">
        <img
          src={individualIllustration}
          alt=""
          className="-my-6 h-24 w-auto sm:-my-8 sm:h-28 lg:-my-10 lg:h-32"
          aria-hidden="true"
        />
      </div>

      <div
        ref={containerRef}
        className="relative flex w-full rounded-lg border-2 border-dashed border-white/70 p-1 sm:w-auto"
      >
        {thumbStyle && (
          <div
            className="absolute top-1 bottom-1 rounded-md bg-white shadow-sm transition-all duration-300 ease-out"
            style={thumbStyle}
            aria-hidden="true"
          />
        )}
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[tab.id] = el
            }}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative z-10 flex-1 cursor-pointer px-3 py-2 text-sm font-semibold transition-colors duration-300 sm:flex-initial sm:px-8 sm:py-2 sm:text-xl ${
              activeTab === tab.id ? 'text-brand-purple-medium' : 'text-white hover:text-white/90'
            }`}
          >
            {t(tab.label)}
          </button>
        ))}
      </div>

      <div className="hidden sm:flex sm:flex-1 sm:justify-center">
        <img
          src={communityIllustration}
          alt=""
          className="-my-6 h-24 w-auto sm:-my-8 sm:h-28 lg:-my-10 lg:h-32"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
