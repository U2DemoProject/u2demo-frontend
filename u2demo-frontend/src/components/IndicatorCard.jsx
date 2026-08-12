export default function IndicatorCard({ title, since, metrics }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 className="text-2xl font-extrabold wrap-break-word text-gray-900 sm:text-3xl">
          {title}
        </h3>
        <span className="text-sm whitespace-nowrap text-gray-400">Since {since}</span>
      </div>

      <div className="mt-5 flex flex-col gap-6">
        {metrics.map((metric) => (
          <div key={metric.description}>
            <p
              className={`text-4xl font-extrabold sm:text-5xl ${
                metric.color === 'purple' ? 'text-[#7d5aa5]' : 'text-[#2f6fae]'
              }`}
            >
              {metric.text}
            </p>
            <p className="mt-1.5 text-base text-gray-500">{metric.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
