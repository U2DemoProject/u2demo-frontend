export default function IndicatorCard({ title, since, metrics }) {
  return (
    <div className="@container flex h-full flex-col rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm @lg:p-8">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 className="text-[clamp(1.25rem,1rem+1.75cqw,1.75rem)] font-extrabold wrap-break-word text-brand-gray-dark">
          {title}
        </h3>
        <span className="text-sm whitespace-nowrap text-brand-gray-medium">Since {since}</span>
      </div>

      <div className="mt-5 flex flex-col gap-6">
        {metrics.map((metric) => (
          <div key={metric.description}>
            <p
              className={`text-[clamp(2rem,1.25rem+6cqw,3.75rem)] font-extrabold wrap-break-word ${
                metric.color === 'purple' ? 'text-brand-purple-dark' : 'text-brand-blue-dark'
              }`}
            >
              {metric.text}
            </p>
            <p className="mt-1.5 text-base text-brand-gray-medium">{metric.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
