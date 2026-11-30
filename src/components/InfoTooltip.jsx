export default function InfoTooltip({ text, className = '', tooltipClassName = 'bg-brand-gray-dark' }) {
  return (
    <span className={`group relative inline-flex ${className}`}>
      <button
        type="button"
        aria-label="More information"
        className="inline-flex h-5 w-5 shrink-0 cursor-help items-center justify-center rounded-full text-current focus:outline-none"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
          <path d="M12,24A12,12,0,1,0,0,12,12.013,12.013,0,0,0,12,24ZM12,5a1.5,1.5,0,1,1-1.5,1.5A1.5,1.5,0,0,1,12,5Zm-1,5h1a2,2,0,0,1,2,2v6a1,1,0,0,1-2,0V12H11a1,1,0,0,1,0-2Z" />
        </svg>
      </button>
      <span
        role="tooltip"
        className={`pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-64 -translate-x-1/2 rounded-lg px-3 py-2 text-xs leading-snug font-normal text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 ${tooltipClassName}`}
      >
        {text}
      </span>
    </span>
  )
}
