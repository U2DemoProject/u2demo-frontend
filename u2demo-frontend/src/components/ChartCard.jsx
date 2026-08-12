import { useMemo, useState } from 'react'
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  annotationPlugin,
)

const SPLIT_INDEX = '08'

export default function ChartCard({ title, series }) {
  const [visible, setVisible] = useState({ consumption: true, production: true })
  const [dateRange, setDateRange] = useState([new Date(2026, 4, 1), new Date(2026, 4, 12)])
  const [rangeStart, rangeEnd] = dateRange

  const datasets = useMemo(
    () => [
      {
        key: 'consumption',
        label: series.consumption.label,
        data: series.consumption.data,
        borderColor: '#7d5aa5',
        backgroundColor: '#7d5aa5',
        pointRadius: 3,
        tension: 0.35,
        hidden: !visible.consumption,
      },
      {
        key: 'production',
        label: series.production.label,
        data: series.production.data,
        borderColor: '#5080be',
        backgroundColor: '#5080be',
        pointRadius: 3,
        tension: 0.35,
        hidden: !visible.production,
      },
    ],
    [series, visible],
  )

  const rawMax = Math.max(...series.consumption.data, ...series.production.data)
  const axisMax = Math.ceil((rawMax * 1.1) / 1000) * 1000

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'nearest', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1f1b2e',
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
        titleFont: { weight: 'normal', size: 11 },
        bodyFont: { weight: 'bold', size: 12 },
      },
      annotation: {
        annotations: {
          splitLine: {
            type: 'line',
            xMin: SPLIT_INDEX,
            xMax: SPLIT_INDEX,
            borderColor: '#d1d5db',
            borderWidth: 1,
            borderDash: [4, 4],
          },
          historicalLabel: {
            type: 'label',
            xValue: SPLIT_INDEX,
            yValue: axisMax,
            yAdjust: 12,
            xAdjust: -60,
            content: ['← Historical'],
            color: '#9ca3af',
            font: { size: 11 },
          },
          forecastLabel: {
            type: 'label',
            xValue: SPLIT_INDEX,
            yValue: axisMax,
            yAdjust: 12,
            xAdjust: 60,
            content: ['Forecast →'],
            color: '#9ca3af',
            font: { size: 11 },
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: axisMax,
        title: { display: true, text: 'Potency W', color: '#9ca3af' },
        grid: { color: '#f1f0f5' },
      },
      x: { grid: { display: false } },
    },
  }

  return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">select period</span>
          <DateRangePicker
            startDate={rangeStart}
            endDate={rangeEnd}
            onChange={setDateRange}
          />
        </div>
      </div>

      <div className="mt-4 min-h-64 min-w-0 flex-1">
        <Line data={{ labels: series.labels, datasets }} options={options} />
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {datasets.map((dataset) => (
          <button
            key={dataset.key}
            type="button"
            onClick={() =>
              setVisible((prev) => ({ ...prev, [dataset.key]: !prev[dataset.key] }))
            }
            className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              visible[dataset.key]
                ? 'border-gray-200 bg-gray-50 text-gray-700'
                : 'border-gray-200 bg-white text-gray-400'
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
