import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import annotationPlugin from 'chartjs-plugin-annotation'
import { Line } from 'react-chartjs-2'
import DateRangePicker from './DateRangePicker.jsx'
import {
  buildAllowedTestDates,
  buildRangeSeries,
  findFirstFutureIndex,
  startOfDay,
} from '../utils/mockEnergyData.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  annotationPlugin,
)
// Chart.js draws text on a <canvas>, so it doesn't inherit the page's CSS
// font — it falls back to its own default (Helvetica/Arial) unless told otherwise.
ChartJS.defaults.font.family = "'Poppins', ui-sans-serif, system-ui, sans-serif"

export default function ChartCard({ title, profile }) {
  const [visible, setVisible] = useState({ consumption: true, production: true })
  const [dateRange, setDateRange] = useState(() => {
    const day = startOfDay(new Date())
    return [day, day]
  })
  const [rangeStart, rangeEnd] = dateRange
  const allowedDates = useMemo(() => buildAllowedTestDates(), [])

  const chartWrapperRef = useRef(null)
  const [chartWidth, setChartWidth] = useState(0)

  useEffect(() => {
    const el = chartWrapperRef.current
    if (!el) return
    const observer = new ResizeObserver((entries) => {
      setChartWidth(entries[0].contentRect.width)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const series = useMemo(() => {
    if (!rangeStart) return null
    // While the user has only picked the range's start date, keep showing a
    // single day instead of making the chart disappear until the end date is set.
    return buildRangeSeries(rangeStart, rangeEnd ?? rangeStart, profile)
  }, [rangeStart, rangeEnd, profile])

  const datasets = useMemo(() => {
    if (!series) return []
    return [
      {
        key: 'consumption',
        label: series.consumption.label,
        data: series.consumption.data,
        borderColor: '#8159a4',
        backgroundColor: '#8159a4',
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.35,
        hidden: !visible.consumption,
      },
      {
        key: 'production',
        label: series.production.label,
        data: series.production.data,
        borderColor: '#4b8cc6',
        backgroundColor: '#4b8cc6',
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.35,
        hidden: !visible.production,
      },
    ]
  }, [series, visible])

  if (!series) return null

  const rawMax = Math.max(...series.consumption.data, ...series.production.data)
  const axisMax = Math.ceil((rawMax * 1.1) * 2) / 2

  // Pick the coarsest step (in hours) that still fits the ticks within the
  // chart's actual rendered width, so labels never crowd on narrow/mobile screens.
  const totalDays = series.points.length / 96
  const totalHours = totalDays * 24
  const estimatedLabelWidth = 46
  const maxLabels = Math.max(3, Math.floor((chartWidth || 320) / estimatedLabelWidth))
  const niceSteps = [1, 2, 3, 4, 6, 8, 12, 24]
  const hourStep = niceSteps.find((step) => totalHours / step <= maxLabels) ?? 24

  // A day only counts as historical if it's today or earlier; the split
  // between historical and forecast only makes sense when the selected
  // range actually crosses into days that haven't happened yet.
  const futureIndex = findFirstFutureIndex(series.points)
  const isForecastOnly = futureIndex === 0
  const isMixed = futureIndex > 0

  const annotations = {}
  if (isMixed) {
    annotations.splitLine = {
      type: 'line',
      xMin: futureIndex,
      xMax: futureIndex,
      borderColor: '#d1d5db',
      borderWidth: 1,
      borderDash: [4, 4],
    }
    annotations.historicalLabel = {
      type: 'label',
      xValue: futureIndex,
      yValue: axisMax,
      yAdjust: 12,
      xAdjust: -60,
      content: ['← Historical'],
      color: '#5c5c5c',
      font: { size: 11 },
    }
    annotations.forecastLabel = {
      type: 'label',
      xValue: futureIndex,
      yValue: axisMax,
      yAdjust: 12,
      xAdjust: 60,
      content: ['Forecast →'],
      color: '#5c5c5c',
      font: { size: 11 },
    }
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'nearest', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#262626',
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
        titleFont: { weight: 'normal', size: 11 },
        bodyFont: { weight: 'bold', size: 12 },
        callbacks: {
          title: (items) => {
            const point = series.points[items[0]?.dataIndex]
            if (!point) return ''
            const day = String(point.getDate()).padStart(2, '0')
            const month = String(point.getMonth() + 1).padStart(2, '0')
            const hours = String(point.getHours()).padStart(2, '0')
            const minutes = String(point.getMinutes()).padStart(2, '0')
            return `${day}/${month} ${hours}:${minutes}`
          },
          label: (item) => `${item.dataset.label}: ${item.formattedValue} kWh`,
        },
      },
      annotation: { annotations },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: axisMax,
        title: { display: true, text: 'Energy kWh', color: '#5c5c5c' },
        ticks: { color: '#5c5c5c' },
        grid: { color: '#ececec' },
      },
      x: {
        ticks: {
          color: '#5c5c5c',
          autoSkip: false,
          maxRotation: 0,
          // Thin out the hour marks as more days are shown, so labels never
          // pile up on top of each other — the day boundary always stays visible.
          callback: (value, index) => {
            const point = series.points[index]
            if (!point || point.getMinutes() !== 0) return ''
            const hours = point.getHours()
            if (hours === 0) {
              const day = String(point.getDate()).padStart(2, '0')
              const month = String(point.getMonth() + 1).padStart(2, '0')
              return `${day}/${month}`
            }
            if (hours % hourStep !== 0) return ''
            return `${String(hours).padStart(2, '0')}:00`
          },
        },
        grid: { display: false },
      },
    },
  }

  return (
    <div className="mb-6 flex min-h-128 min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-bold text-brand-gray-dark">{title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-sm text-brand-gray-medium">select period</span>
          <DateRangePicker
            startDate={rangeStart}
            endDate={rangeEnd}
            onChange={setDateRange}
            includeDates={allowedDates}
          />
        </div>
      </div>

      {isForecastOnly && (
        <div className="mt-3 w-fit rounded-lg bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-700">
          This is forecasted data — the selected period hasn't happened yet.
        </div>
      )}

      <div ref={chartWrapperRef} className="relative mt-4 min-h-64 min-w-0 flex-1">
        <Line data={{ labels: series.labels, datasets }} options={options} />
      </div>

      <div className="mt-4 flex min-w-0 flex-wrap justify-center gap-2 sm:gap-3">
        {datasets.map((dataset) => (
          <button
            key={dataset.key}
            type="button"
            onClick={() =>
              setVisible((prev) => ({ ...prev, [dataset.key]: !prev[dataset.key] }))
            }
            style={{ borderColor: `${dataset.borderColor}4D` }}
            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
              visible[dataset.key] ? 'bg-brand-gray-lighter text-brand-gray-medium' : 'bg-white text-brand-gray-medium/50'
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: dataset.borderColor }}
            />
            {dataset.label}
          </button>
        ))}
      </div>
    </div>
  )
}
