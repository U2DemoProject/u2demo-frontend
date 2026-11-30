import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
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
import { ChevronDownIcon, SearchIcon } from './icons.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useFormatters } from '../i18n/format.js'
import ChartLoading from './ChartLoading.jsx'
import {
  appendForecast,
  fetchAggregateSeries,
  fetchAvailableDatesForMeters,
  fetchForecastForMeters,
} from '../utils/realEnergyData.js'
import { resolveCommunityMeterIds } from '../utils/meterSources.js'

const hhmm = (p) =>
  `${String(p.getHours()).padStart(2, '0')}:${String(p.getMinutes()).padStart(2, '0')}`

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

const COMMUNITY_PROFILE = {
  scale: 60,
  seed: 101,
  consumptionLabel: 'Community Consumption',
  productionLabel: 'Community Production',
}

const PARTICIPANT_COLORS = [
  { consumption: '#8159a4', production: '#4b8cc6' },
  { consumption: '#b08968', production: '#305d91' },
  { consumption: '#a97fc4', production: '#7ea9d6' },
  { consumption: '#3d2f5c', production: '#8fb8de' },
  { consumption: '#c7a8dd', production: '#1f3a56' },
]

const MAX_SELECTED_PARTICIPANTS = 5

const PICKER_WIDTH = 288

function ParticipantPicker({ participants, selectedIds, onToggle, onClose, anchorRect }) {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const panelRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const trimmedQuery = query.trim().toLowerCase()
  const filtered = participants.filter((participant) =>
    participant.name.toLowerCase().includes(trimmedQuery),
  )
  const atMax = selectedIds.length >= MAX_SELECTED_PARTICIPANTS

  // Rendered through a portal (see below) so it can float above the card
  // without needing the card itself to allow overflow — that overflow was
  // otherwise breaking the chart canvas's sizing, especially on mobile.
  const left = Math.min(anchorRect.left, window.innerWidth - PICKER_WIDTH - 16)

  return createPortal(
    <div
      ref={panelRef}
      style={{ position: 'fixed', top: anchorRect.bottom + 8, left, width: PICKER_WIDTH }}
      className="z-50 rounded-xl border border-brand-gray-border bg-white p-3 shadow-lg"
    >
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('Search participant')}
          className="w-full rounded-lg border border-brand-gray-border py-2 pr-8 pl-3 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light"
        />
        <SearchIcon className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-brand-gray-medium" />
      </div>

      <p className="mt-2 text-xs text-brand-gray-medium">
        {t('Up to {max} participants · {count} selected', {
          max: MAX_SELECTED_PARTICIPANTS,
          count: selectedIds.length,
        })}
      </p>

      <div className="app-scroll mt-1 max-h-56 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="px-1 py-2 text-sm text-brand-gray-medium">{t('No participants found.')}</p>
        ) : (
          filtered.map((participant) => {
            const isSelected = selectedIds.includes(participant.id)
            const isDisabled = !isSelected && atMax
            return (
              <label
                key={participant.id}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${
                  isDisabled
                    ? 'cursor-not-allowed opacity-40'
                    : 'cursor-pointer hover:bg-brand-gray-lighter'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  disabled={isDisabled}
                  onChange={() => onToggle(participant.id)}
                  className="h-4 w-4 cursor-pointer accent-brand-purple-medium"
                />
                <span className="flex-1 truncate text-brand-gray-dark">{participant.name}</span>
              </label>
            )
          })
        )}
      </div>
    </div>,
    document.body,
  )
}

export default function ManagerConsumptionChart({ title, participants }) {
  const { t } = useLanguage()
  const { locale } = useFormatters()
  const [mode, setMode] = useState('community')
  const [selectedIds, setSelectedIds] = useState(() => participants.slice(0, 2).map((p) => p.id))
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [pickerAnchorRect, setPickerAnchorRect] = useState(null)
  const participantsButtonRef = useRef(null)
  const [hiddenKeys, setHiddenKeys] = useState(() => new Set())

  const [dateRange, setDateRange] = useState([null, null])
  const [rangeStart, rangeEnd] = dateRange

  const chartWrapperRef = useRef(null)
  const chartInstanceRef = useRef(null)
  const [chartWidth, setChartWidth] = useState(0)
  // Deprioritize re-renders driven by resize so the browser can keep
  // painting the shrinking layout smoothly instead of racing this
  // component's (heavier, due to the toggle/picker header) re-render on
  // every single resize tick.
  const deferredChartWidth = useDeferredValue(chartWidth)

  useEffect(() => {
    const el = chartWrapperRef.current
    if (!el) return
    const observer = new ResizeObserver((entries) => {
      setChartWidth(entries[0].contentRect.width)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Community = the sum of all the members' meters (derived from assets, not the
  // polluted /meters list). See utils/meterSources.js.
  const [communityMeterIds, setCommunityMeterIds] = useState([])
  const [meterLoading, setMeterLoading] = useState(true)
  useEffect(() => {
    let cancelled = false
    resolveCommunityMeterIds()
      .then((ids) => {
        if (!cancelled) setCommunityMeterIds(ids)
      })
      .finally(() => {
        if (!cancelled) setMeterLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])
  const meterKey = communityMeterIds.join(',')
  const hasMeters = communityMeterIds.length > 0

  // Days any community meter has data for — the only selectable dates (no mock
  // fallback). null = still loading.
  const [availableDates, setAvailableDates] = useState(null)
  useEffect(() => {
    let cancelled = false
    if (meterLoading) return undefined
    if (!hasMeters) {
      setAvailableDates([])
      return undefined
    }
    setAvailableDates(null)
    fetchAvailableDatesForMeters(communityMeterIds)
      .then((dates) => {
        if (cancelled) return
        setAvailableDates(dates)
        if (dates.length > 0) {
          const latest = dates[dates.length - 1]
          setDateRange([latest, latest])
        }
      })
      .catch(() => {
        if (!cancelled) setAvailableDates([])
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meterKey, meterLoading])

  const [realCommunity, setRealCommunity] = useState(null)
  const [realPending, setRealPending] = useState(false)
  useEffect(() => {
    let cancelled = false
    if (!hasMeters || !rangeStart) {
      setRealCommunity(null)
      setRealPending(false)
      return
    }
    setRealPending(true)
    fetchAggregateSeries(communityMeterIds, rangeStart, rangeEnd ?? rangeStart, {
      consumptionLabel: COMMUNITY_PROFILE.consumptionLabel,
      productionLabel: COMMUNITY_PROFILE.productionLabel,
    })
      .then((s) => {
        if (!cancelled) {
          setRealCommunity(s)
          setRealPending(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRealCommunity(null)
          setRealPending(false)
        }
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meterKey, rangeStart, rangeEnd])

  // Real 24h consumption forecast for the community meters (manager/runner
  // sessions only). Appended to the community consumption curve as a dashed
  // continuation when it picks up where the readings end.
  const [forecast, setForecast] = useState(null)
  useEffect(() => {
    let cancelled = false
    setForecast(null)
    if (meterLoading || !hasMeters) return undefined
    fetchForecastForMeters(communityMeterIds)
      .then((f) => {
        if (!cancelled) setForecast(f)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meterKey, meterLoading])

  // Per-participant real series. Only members with data are passed in, so the
  // selector can't offer an empty one. Fetched for the selected members + range.
  const participantsAvailable = participants.length > 0
  const selectedKey = selectedIds.join(',')
  const [participantSeries, setParticipantSeries] = useState({})
  const [participantsPending, setParticipantsPending] = useState(false)
  useEffect(() => {
    let cancelled = false
    if (mode !== 'participants' || !rangeStart || selectedIds.length === 0) {
      setParticipantSeries({})
      setParticipantsPending(false)
      return undefined
    }
    setParticipantsPending(true)
    const selected = participants.filter((p) => selectedIds.includes(p.id))
    Promise.all(
      selected.map((p) =>
        fetchAggregateSeries(p.meterIds, rangeStart, rangeEnd ?? rangeStart, {
          consumptionLabel: `${t('Consumption')} ${p.name}`,
          productionLabel: `${t('Production')} ${p.name}`,
        })
          .then((s) => [p.id, s])
          .catch(() => [p.id, null]),
      ),
    ).then((entries) => {
      if (!cancelled) {
        setParticipantSeries(Object.fromEntries(entries))
        setParticipantsPending(false)
      }
    })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, selectedKey, rangeStart, rangeEnd, participants, t])

  // Default the selection to the first member with data, once they've loaded.
  useEffect(() => {
    if (participants.length === 0) return
    setSelectedIds((prev) => (prev.length ? prev : participants.slice(0, 1).map((p) => p.id)))
  }, [participants])

  // Still determining real data (discovering community meters, loading available
  // days, or fetching readings for the current mode).
  const datesLoading = meterLoading || availableDates === null
  const hasData = Array.isArray(availableDates) && availableDates.length > 0
  const resolvingReal =
    datesLoading || (mode === 'community' ? realPending : participantsPending)

  function toggleParticipant(id) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((existing) => existing !== id)
        : prev.length >= MAX_SELECTED_PARTICIPANTS
          ? prev
          : [...prev, id],
    )
  }

  function toggleDatasetKey(key) {
    setHiddenKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const series = useMemo(() => {
    if (!rangeStart) return null

    if (mode === 'community') {
      // Real meter readings only — no generated fallback. Empty until the data
      // for the selected range has loaded.
      if (!realCommunity) return { points: [], labels: [], datasets: [], forecastStartIndex: -1 }
      // Continue the consumption curve with the real forecast (dashed) when it
      // picks up where the readings end.
      const s = appendForecast(realCommunity, forecast)
      return {
        points: s.points,
        labels: s.labels,
        forecastStartIndex: s.forecastStartIndex ?? -1,
        datasets: [
          { key: 'community-consumption', label: s.consumption.label ?? COMMUNITY_PROFILE.consumptionLabel, data: s.consumption.data, color: '#8159a4' },
          { key: 'community-production', label: s.production.label ?? COMMUNITY_PROFILE.productionLabel, data: s.production.data, color: '#4b8cc6' },
        ],
      }
    }

    // Per-participant: each selected member's real series, aligned on a shared
    // time axis (members may report on different grids). No forecast here.
    const selected = participants.filter((p) => selectedIds.includes(p.id))
    const withSeries = selected
      .map((p) => ({ p, s: participantSeries[p.id] }))
      .filter((x) => x.s && x.s.points.length > 0)
    if (withSeries.length === 0) {
      return { points: [], labels: [], datasets: [], forecastStartIndex: -1 }
    }

    const timeSet = new Set()
    withSeries.forEach(({ s }) => s.points.forEach((pt) => timeSet.add(pt.getTime())))
    const times = [...timeSet].sort((a, b) => a - b)
    const points = times.map((time) => new Date(time))
    const labels = points.map(hhmm)

    const datasets = []
    withSeries.forEach(({ p, s }, index) => {
      const indexByTime = new Map(s.points.map((pt, i) => [pt.getTime(), i]))
      const cons = times.map((time) =>
        indexByTime.has(time) ? s.consumption.data[indexByTime.get(time)] : null,
      )
      const prod = times.map((time) =>
        indexByTime.has(time) ? s.production.data[indexByTime.get(time)] : null,
      )
      const colors = PARTICIPANT_COLORS[index % PARTICIPANT_COLORS.length]
      datasets.push({ key: `${p.id}-consumption`, label: s.consumption.label, data: cons, color: colors.consumption })
      // Only add a production line when there's actual production (net meters have none).
      if (prod.some((v) => v != null)) {
        datasets.push({ key: `${p.id}-production`, label: s.production.label, data: prod, color: colors.production })
      }
    })

    return { points, labels, datasets, forecastStartIndex: -1 }
  }, [mode, rangeStart, selectedIds, participants, realCommunity, forecast, participantSeries])

  const chartDatasets = useMemo(() => {
    if (!series) return []
    // Draw the consumption line dotted across the forecast continuation.
    const forecastStart = series.forecastStartIndex ?? -1
    const forecastDash = (ctx) =>
      forecastStart !== -1 && ctx.p0DataIndex >= forecastStart - 1 ? [2, 3] : undefined
    return series.datasets.map((dataset) => ({
      key: dataset.key,
      label: dataset.label,
      data: dataset.data,
      borderColor: dataset.color,
      backgroundColor: dataset.color,
      pointRadius: 0,
      pointHoverRadius: 4,
      tension: 0.35,
      hidden: hiddenKeys.has(dataset.key),
      segment: { borderDash: forecastDash },
    }))
  }, [series, hiddenKeys])

  // Note: never early-return before this point — the card (with its loader) must
  // render from the first paint, even before the meters/dates have resolved
  // (series is null then). The computations below are all guarded by `isEmpty`.
  const isEmpty = !series || series.datasets.length === 0
  const allValues = isEmpty ? [0] : series.datasets.flatMap((d) => d.data)
  const rawMax = Math.max(...allValues)
  const axisMax = Math.ceil((rawMax * 1.1) * 2) / 2

  // Hour-label density is based on the real time span, not an assumed point
  // count — readings may be 15-minute (mock) or hourly (API), so a point-count
  // heuristic would crowd the axis when the interval differs.
  const spanMs =
    !isEmpty && series.points.length > 1
      ? series.points[series.points.length - 1].getTime() - series.points[0].getTime()
      : 0
  const totalHours = spanMs / 3600000 || 24
  // Minimum pixels between two hour labels. Lower = more labels shown; for a
  // short label like "08:00" (~30px) this keeps a small gap while fitting more
  // hours on wider charts and shorter ranges, and still thins out big ranges.
  const estimatedLabelWidth = 38
  const maxLabels = Math.max(3, Math.floor((deferredChartWidth || 320) / estimatedLabelWidth))
  const niceSteps = [1, 2, 3, 4, 6, 8, 12, 24]
  const hourStep = niceSteps.find((step) => totalHours / step <= maxLabels) ?? 24

  const futureIndex = isEmpty ? -1 : (series.forecastStartIndex ?? -1)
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
      content: [t('← Historical')],
      color: '#5c5c5c',
      font: { size: 11 },
    }
    annotations.forecastLabel = {
      type: 'label',
      xValue: futureIndex,
      yValue: axisMax,
      yAdjust: 12,
      xAdjust: 60,
      content: [t('Forecast →')],
      color: '#5c5c5c',
      font: { size: 11 },
    }
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    locale,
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
            const point = series?.points?.[items[0]?.dataIndex]
            if (!point) return ''
            const day = String(point.getDate()).padStart(2, '0')
            const month = String(point.getMonth() + 1).padStart(2, '0')
            const hours = String(point.getHours()).padStart(2, '0')
            const minutes = String(point.getMinutes()).padStart(2, '0')
            return `${day}/${month} ${hours}:${minutes}`
          },
          label: (item) => `${t(item.dataset.label)}: ${item.formattedValue} kWh`,
        },
      },
      annotation: { annotations },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: axisMax,
        title: { display: true, text: t('Energy kWh'), color: '#5c5c5c' },
        ticks: { color: '#5c5c5c' },
        grid: { color: '#ececec' },
      },
      x: {
        ticks: {
          color: '#5c5c5c',
          autoSkip: false,
          maxRotation: 0,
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
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-4">
          <h3 className="min-w-0 text-2xl font-bold text-brand-gray-dark">{t(title)}</h3>

          <div className="flex min-w-0 items-center">
            <button
              type="button"
              onClick={() => {
                setMode('community')
                setIsPickerOpen(false)
              }}
              className={`rounded-l-lg border-2 border-r-0 px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                mode === 'community'
                  ? 'border-brand-gray-dark bg-brand-gray-dark text-white'
                  : 'cursor-pointer border-dashed border-brand-gray-medium text-brand-gray-medium hover:text-brand-gray-dark'
              }`}
            >
              {t('Community')}
            </button>
            <div className="relative">
              <button
                ref={participantsButtonRef}
                type="button"
                disabled={!participantsAvailable}
                onClick={() => {
                  if (!participantsAvailable) return
                  const opening = mode !== 'participants' || !isPickerOpen
                  setMode('participants')
                  if (opening) {
                    setPickerAnchorRect(participantsButtonRef.current?.getBoundingClientRect() ?? null)
                  }
                  setIsPickerOpen(opening)
                }}
                className={`flex items-center gap-1 rounded-r-lg border-2 border-l-0 px-2.5 py-1.5 text-xs font-semibold transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                  mode === 'participants'
                    ? 'border-brand-gray-dark bg-brand-gray-dark text-white'
                    : participantsAvailable
                      ? 'cursor-pointer border-dashed border-brand-gray-medium text-brand-gray-medium hover:text-brand-gray-dark'
                      : 'cursor-not-allowed border-dashed border-brand-gray-border text-brand-gray-medium/40'
                }`}
              >
                {t('Participants')}
                {participantsAvailable && selectedIds.length > 0 && (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-brand-gray-dark sm:h-5 sm:w-5 sm:text-xs">
                    {selectedIds.length}
                  </span>
                )}
                <ChevronDownIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </button>
              {isPickerOpen && mode === 'participants' && pickerAnchorRect && (
                <ParticipantPicker
                  participants={participants}
                  selectedIds={selectedIds}
                  onToggle={toggleParticipant}
                  onClose={() => setIsPickerOpen(false)}
                  anchorRect={pickerAnchorRect}
                />
              )}
            </div>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <span className="text-sm text-brand-gray-medium">{t('select period')}</span>
          <DateRangePicker
            startDate={rangeStart}
            endDate={rangeEnd}
            onChange={setDateRange}
            includeDates={hasData ? availableDates : []}
          />
        </div>
      </div>

      <div ref={chartWrapperRef} className="relative mt-4 min-h-64 min-w-0 flex-1">
        {resolvingReal ? (
          <ChartLoading />
        ) : isEmpty ? (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-brand-gray-medium">
            {t(
              mode === 'participants' && selectedIds.length === 0
                ? 'Select at least one participant to see their consumption and production.'
                : 'No energy data available yet.',
            )}
          </div>
        ) : (
          <Line
            ref={chartInstanceRef}
            data={{ labels: series.labels, datasets: chartDatasets }}
            options={options}
          />
        )}
      </div>

      {!resolvingReal && !isEmpty && (
        <>
          <div className="mt-4 flex min-w-0 flex-wrap justify-center gap-2 sm:gap-3">
            {chartDatasets.map((dataset) => (
              <button
                key={dataset.key}
                type="button"
                onClick={() => toggleDatasetKey(dataset.key)}
                style={{ borderColor: `${dataset.borderColor}4D` }}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                  !dataset.hidden
                    ? 'bg-brand-gray-lighter text-brand-gray-medium'
                    : 'bg-white text-brand-gray-medium/50'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: dataset.borderColor }}
                />
                {t(dataset.label)}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
