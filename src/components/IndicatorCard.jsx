import InfoTooltip from './InfoTooltip.jsx'
import GaugeBar from './GaugeBar.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function IndicatorCard({ title, since, metrics, pending = false }) {
  const { t } = useLanguage()
  return (
    <div className="@container flex h-full flex-col rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm @lg:p-8">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 className="text-[clamp(1.25rem,1rem+1.75cqw,1.75rem)] font-extrabold wrap-break-word text-brand-gray-dark">
          {t(title)}
        </h3>
        {pending && (
          <span className="rounded-full bg-brand-gray-lighter px-2 py-0.5 text-xs font-semibold text-brand-gray-medium">
            {t('No data yet')}
          </span>
        )}
        {since && (
          <span className="text-sm whitespace-nowrap text-brand-gray-medium">
            {t('Since {since}', { since })}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-6">
        {metrics.map((metric, index) => {
          const isPurple = metric.color === 'purple'
          return (
            <div key={metric.description ?? metric.gauge?.minLabel ?? index}>
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={`text-[clamp(2rem,1.25rem+6cqw,3.75rem)] font-extrabold wrap-break-word ${
                    isPurple ? 'text-brand-purple-dark' : 'text-brand-blue-dark'
                  }`}
                >
                  {metric.text}
                </p>
                {metric.info && (
                  <InfoTooltip
                    text={t(metric.info)}
                    className={isPurple ? 'text-brand-purple-dark' : 'text-brand-blue-dark'}
                    tooltipClassName={isPurple ? 'bg-brand-purple-dark' : 'bg-brand-blue-dark'}
                  />
                )}
              </div>
              {metric.gauge ? (
                <GaugeBar
                  value={metric.gauge.value}
                  gradient={metric.gauge.gradient}
                  minLabel={metric.gauge.minLabel}
                  maxLabel={metric.gauge.maxLabel}
                  markerColor={isPurple ? '#3d2f5c' : '#1f3a56'}
                  markerPosition={metric.gauge.markerPosition ?? 'top'}
                />
              ) : (
                metric.description && (
                  <p className="mt-1.5 text-base text-brand-gray-medium">{t(metric.description)}</p>
                )
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
