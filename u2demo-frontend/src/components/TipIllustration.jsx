import tipPie from '../assets/tip_pie.png'
import tipGlobe from '../assets/tip_globe.png'
import tipHouse from '../assets/tip_house.png'

const imageVariants = {
  pie: tipPie,
  globe: tipGlobe,
  house: tipHouse,
}

const svgVariants = {
  bulb: (
    <>
      <circle cx="30" cy="26" r="16" fill="#f4b8d0" />
      <path d="M23 26a7 7 0 0 1 14 0c0 3-2 4.5-3 6.5H26c-1-2-3-3.5-3-6.5Z" fill="#ffffff" />
      <rect x="26" y="34" width="8" height="4" rx="1" fill="#7d5aa5" />
      <rect x="27" y="39" width="6" height="3" rx="1" fill="#5080be" />
      <path d="M30 6v4M12 26H8M52 26h-4M16 12l3 3M44 12l-3 3" stroke="#7d5aa5" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  gauge: (
    <>
      <path d="M8 34a22 22 0 0 1 44 0Z" fill="#a8d8ea" />
      <path d="M8 34a22 22 0 0 1 12-19.5" fill="#7d5aa5" />
      <circle cx="30" cy="34" r="3.5" fill="#1f1b2e" />
      <path d="M30 34 20 22" stroke="#1f1b2e" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 40h52" stroke="#5080be" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
}

export default function TipIllustration({ variant = 'pie' }) {
  if (imageVariants[variant]) {
    return (
      <img
        src={imageVariants[variant]}
        alt=""
        className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
        aria-hidden="true"
      />
    )
  }

  return (
    <svg
      viewBox="0 0 60 60"
      className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
      aria-hidden="true"
    >
      {svgVariants[variant]}
    </svg>
  )
}
