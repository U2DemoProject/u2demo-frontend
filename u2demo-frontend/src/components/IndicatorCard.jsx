export default function IndicatorCard({ title, metrics }) {
  return (
    <div className="flex min-w-64 flex-1 snap-start flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <div className="mt-4 flex flex-col gap-3">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-gray-900">
                {metric.value}
              </span>
              <span className="text-sm text-gray-500">{metric.unit}</span>
            </div>
            <p className="text-xs text-gray-400">{metric.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
