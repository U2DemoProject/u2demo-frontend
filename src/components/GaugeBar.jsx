import { useLanguage } from '../i18n/LanguageContext.jsx'

const SEGMENTS = 11

// A small segmented gradient gauge for a 0–1 metric (JFI / Gini), with min/max
// labels underneath and a triangular marker at the value's position. When `value`
// is null/undefined (no data yet) the bar and labels still render, just without a
// marker — so the card shows the indicator exists before real values arrive.
export default function GaugeBar({
  value,
  gradient,
  minLabel,
  maxLabel,
  markerColor = '#374151',
  markerPosition = 'top',
}) {
  const { t } = useLanguage()
  const hasValue = typeof value === 'number' && !Number.isNaN(value)
  const pct = hasValue ? Math.max(0, Math.min(1, value)) * 100 : null

  return (
    <div className="mt-3">
      <div className="relative h-2.5 w-full rounded-full" style={{ background: gradient }}>
        {/* White dividers over the gradient give the segmented look. */}
        <div className="absolute inset-0 flex overflow-hidden rounded-full">
          {Array.from({ length: SEGMENTS }).map((_, i) => (
            <div key={i} className="flex-1 border-r-2 border-white last:border-r-0" />
          ))}
        </div>

        {pct != null &&
          (markerPosition === 'top' ? (
            <span
              aria-hidden="true"
              className="absolute h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[7px] border-x-transparent"
              style={{ left: `${pct}%`, top: '-8px', borderTopColor: markerColor }}
            />
          ) : (
            <span
              aria-hidden="true"
              className="absolute h-0 w-0 -translate-x-1/2 border-x-[5px] border-b-[7px] border-x-transparent"
              style={{ left: `${pct}%`, bottom: '-8px', borderBottomColor: markerColor }}
            />
          ))}
      </div>

      <div className="mt-1.5 flex justify-between text-sm text-brand-gray-medium">
        <span>{t(minLabel)}</span>
        <span>{t(maxLabel)}</span>
      </div>
    </div>
  )
}
