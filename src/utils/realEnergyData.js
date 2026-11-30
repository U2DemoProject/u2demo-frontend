import {
  getAlgorithms,
  getAlgorithmExecutions,
  getExecution,
  getMeterReadings,
  getMeters,
} from '../api/services.js'
import { extractList, mapReadings } from '../api/adapters.js'

// Midnight of the given date, in local time.
export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function parseJson(value) {
  if (value == null) return null
  if (typeof value === 'object') return value
  if (typeof value !== 'string') return null
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

// Real consumption/production series from the API, as a drop-in replacement for
// the mock generator (same { points, labels, consumption, production } shape).
//
// GET /api/v1/meters/{id}/readings returns [{ time, value }]. Where a meter
// reports directed energy it is split by `direction` (IMPORT = consumption,
// EXPORT = production). The demo's synthetic meters instead expose a single net
// power series (no direction), which we fall back to and show as consumption.

function endOfDay(date) {
  const d = startOfDay(date)
  d.setDate(d.getDate() + 1)
  return d
}

function asArray(response) {
  return Array.isArray(response) ? response : extractList(response)
}

export async function fetchMeterSeries(
  meterId,
  startDate,
  endDate,
  { consumptionLabel, productionLabel } = {},
) {
  if (!meterId || !startDate) return null

  const params = {
    from: startOfDay(startDate).toISOString(),
    to: endOfDay(endDate ?? startDate).toISOString(),
    limit: 10000,
  }

  const readDir = (direction) =>
    getMeterReadings(meterId, direction ? { ...params, direction } : params)
      .then(asArray)
      .catch(() => [])

  let [importArr, exportArr] = await Promise.all([readDir('IMPORT'), readDir('EXPORT')])

  // Synthetic meters return a single, undirected series — fall back to it.
  let netOnly = false
  if (importArr.length === 0 && exportArr.length === 0) {
    importArr = await readDir(null)
    netOnly = true
  }
  if (importArr.length === 0 && exportArr.length === 0) return null

  const mapped = mapReadings(importArr, exportArr)
  if (mapped.points.length === 0) return null

  return {
    points: mapped.points,
    labels: mapped.labels,
    consumption: { label: consumptionLabel, data: mapped.consumption.data },
    // With only a net series there's no production to show — null values render
    // as a gap (no flat zero line) while keeping the array length aligned.
    production: {
      label: productionLabel,
      data: netOnly ? mapped.production.data.map(() => null) : mapped.production.data,
    },
  }
}

// Distinct calendar days (startOfDay) a meter actually has readings for, within
// the last `days` days. Used to restrict the date picker to dates that have
// data — the chart no longer falls back to generated data, so only days present
// here are selectable. Returns a sorted (ascending) Date[], possibly empty.
export async function fetchAvailableDates(meterId, { days = 60 } = {}) {
  if (!meterId) return []
  const to = new Date()
  const from = new Date(to.getTime() - days * 24 * 60 * 60 * 1000)
  const params = { from: from.toISOString(), to: to.toISOString(), limit: 10000 }

  const readDir = (direction) =>
    getMeterReadings(meterId, direction ? { ...params, direction } : params)
      .then(asArray)
      .catch(() => [])

  // IMPORT + EXPORT where the meter is directed; otherwise the single net series.
  let rows = (await readDir('IMPORT')).concat(await readDir('EXPORT'))
  if (rows.length === 0) rows = await readDir(null)

  const byDay = new Map()
  for (const row of rows) {
    const raw = row?.time ?? row?.timestamp ?? row?.date ?? row?.t
    if (!raw) continue
    const parsed = new Date(raw)
    if (Number.isNaN(parsed.getTime())) continue
    const day = startOfDay(parsed)
    byDay.set(day.getTime(), day)
  }
  return [...byDay.values()].sort((a, b) => a.getTime() - b.getTime())
}

// Real 24h consumption forecast for a meter, from the FORECAST_MODEL_FORECAST
// algorithm's latest completed run. The predicted series lives in the execution's
// `outputJson.forecast_series.values` ([{ time, value }], value in kW — the same
// quantity/scale as the meter readings). Returns { points, data, unit } or null.
//
// Requires EC_MANAGER / ALGORITHM_RUNNER (the algorithm endpoints 403 for an
// EC_MEMBER), so this resolves to null for a participant session and the chart
// simply shows no forecast. See INTEGRATION_NOTES.md.
export async function fetchForecastSeries(meterId) {
  if (!meterId) return null
  try {
    const algorithms = extractList(await getAlgorithms())
    const forecastAlg = algorithms.find((a) =>
      String(a.name ?? '').includes('FORECAST_MODEL_FORECAST'),
    )
    if (!forecastAlg) return null

    const executions = extractList(await getAlgorithmExecutions(forecastAlg.id, { limit: 20 }))
    const completed = executions
      .filter((e) => String(e.status ?? '').toUpperCase() === 'COMPLETED')
      .sort((a, b) => Number(b.run_id ?? b.id ?? 0) - Number(a.run_id ?? a.id ?? 0))

    for (const exec of completed) {
      const runId = exec.run_id ?? exec.id
      if (!runId) continue
      const output = parseJson((await getExecution(forecastAlg.id, runId))?.outputJson)
      const fs = output?.forecast_series
      if (!fs || !Array.isArray(fs.values)) continue
      if (fs.series_id && meterId && fs.series_id !== meterId) continue
      // Forecast timestamps have no timezone suffix; parsed as local time. The
      // pilot runs in WET (UTC+0 in winter), so this lines up with the UTC meter
      // readings. Revisit if the deployment ever spans a non-UTC offset.
      const pts = fs.values
        .map((v) => ({ p: new Date(v.time), v: Number(v.value) }))
        .filter((x) => !Number.isNaN(x.p.getTime()) && Number.isFinite(x.v))
      if (pts.length === 0) continue
      return { points: pts.map((x) => x.p), data: pts.map((x) => x.v), unit: fs.unit }
    }
    return null
  } catch {
    return null
  }
}

// Median gap (ms) between consecutive points — the series' sampling interval.
function medianStepMs(points) {
  if (!points || points.length < 2) return 0
  const diffs = []
  for (let i = 1; i < points.length; i++) diffs.push(points[i].getTime() - points[i - 1].getTime())
  diffs.sort((a, b) => a - b)
  return diffs[Math.floor(diffs.length / 2)] || 0
}

// Resample a forecast so its interval matches the real series. The chart's x-axis
// is categorical (every point takes equal width), so a 15-min forecast would make
// a forecast day ~4× wider than an hourly real day. Keeping only the forecast
// points that fall on the real series' grid (same phase as `anchorMs`) makes a
// forecast day occupy the same width as a real one. Falls back to the original
// forecast if it's already as coarse as the real data, or if nothing lines up.
function matchForecastCadence(forecast, realStepMs, anchorMs) {
  const fcStep = medianStepMs(forecast.points)
  if (!(realStepMs > 0 && fcStep > 0 && fcStep < realStepMs - 1)) return forecast
  const kept = []
  forecast.points.forEach((p, i) => {
    if (Math.abs((p.getTime() - anchorMs) % realStepMs) < fcStep / 2) kept.push(i)
  })
  if (kept.length < 2) return forecast
  const last = forecast.points.length - 1
  if (kept[kept.length - 1] !== last) kept.push(last)
  return {
    ...forecast,
    points: kept.map((i) => forecast.points[i]),
    data: kept.map((i) => forecast.data[i]),
  }
}

// Continue a real consumption series with its forecast: when the forecast begins
// right after the series' last real point (within ~3h), append the predicted
// points to the consumption curve and report the index where the forecast starts
// (so it can be drawn dashed). Otherwise returns the series unchanged with
// forecastStartIndex = -1. Production is padded with nulls over the forecast span.
export function appendForecast(series, rawForecast) {
  if (!series) return series
  if (!rawForecast || rawForecast.points.length === 0) {
    return { ...series, forecastStartIndex: -1 }
  }
  const lastReal = series.points[series.points.length - 1]?.getTime() ?? 0
  // Match the forecast's sampling interval to the readings so a forecast day
  // doesn't take more horizontal room than a real day on the category axis.
  const forecast = matchForecastCadence(rawForecast, medianStepMs(series.points), lastReal)

  const gapHours = (forecast.points[0].getTime() - lastReal) / 3600000
  if (!(gapHours > 0 && gapHours <= 3)) {
    return { ...series, forecastStartIndex: -1 }
  }

  const future = forecast.points
    .map((p, i) => ({ p, v: forecast.data[i] }))
    .filter((x) => x.p.getTime() > lastReal)
  if (future.length === 0) return { ...series, forecastStartIndex: -1 }

  const forecastStartIndex = series.points.length
  const points = [...series.points, ...future.map((x) => x.p)]
  const labels = points.map(
    (p) => `${String(p.getHours()).padStart(2, '0')}:${String(p.getMinutes()).padStart(2, '0')}`,
  )
  return {
    points,
    labels,
    consumption: {
      label: series.consumption.label,
      data: [...series.consumption.data, ...future.map((x) => x.v)],
    },
    production: {
      label: series.production.label,
      data: [...series.production.data, ...future.map(() => null)],
    },
    forecastStartIndex,
  }
}

const hhmm = (p) =>
  `${String(p.getHours()).padStart(2, '0')}:${String(p.getMinutes()).padStart(2, '0')}`

// Cheap check: does a meter have any reading in the last `days` days? Used to
// keep the per-participant view to members that actually have data to show.
export async function meterHasData(meterId, { days = 60 } = {}) {
  if (!meterId) return false
  const to = new Date()
  const from = new Date(to.getTime() - days * 24 * 60 * 60 * 1000)
  const params = { from: from.toISOString(), to: to.toISOString(), limit: 1 }
  const probe = (dir) =>
    getMeterReadings(meterId, dir ? { ...params, direction: dir } : params)
      .then(asArray)
      .catch(() => [])
  if ((await probe('IMPORT')).length > 0) return true
  if ((await probe('EXPORT')).length > 0) return true
  return (await probe(null)).length > 0
}

// Aggregate several meters into one series by summing values at matching
// timestamps (used for the community total = sum of the member meters). For a
// single meter this is just that meter's series. Returns null if none have data.
export async function fetchAggregateSeries(meterIds, startDate, endDate, labels = {}) {
  if (!Array.isArray(meterIds) || meterIds.length === 0 || !startDate) return null
  const serieses = (
    await Promise.all(
      meterIds.map((id) => fetchMeterSeries(id, startDate, endDate, labels).catch(() => null)),
    )
  ).filter(Boolean)
  if (serieses.length === 0) return null
  if (serieses.length === 1) return serieses[0]

  const cons = new Map()
  const prod = new Map()
  for (const s of serieses) {
    s.points.forEach((p, i) => {
      const k = p.getTime()
      const c = s.consumption.data[i]
      const pr = s.production.data[i]
      if (c != null) cons.set(k, (cons.get(k) ?? 0) + c)
      if (pr != null) prod.set(k, (prod.get(k) ?? 0) + pr)
    })
  }
  const times = [...new Set([...cons.keys(), ...prod.keys()])].sort((a, b) => a - b)
  const points = times.map((t) => new Date(t))
  return {
    points,
    labels: points.map(hhmm),
    consumption: { label: labels.consumptionLabel, data: times.map((t) => (cons.has(t) ? cons.get(t) : null)) },
    production: { label: labels.productionLabel, data: times.map((t) => (prod.has(t) ? prod.get(t) : null)) },
  }
}

// Union of the days any of the meters has data for (the picker's selectable days).
export async function fetchAvailableDatesForMeters(meterIds) {
  if (!Array.isArray(meterIds) || meterIds.length === 0) return []
  const lists = await Promise.all(meterIds.map((id) => fetchAvailableDates(id).catch(() => [])))
  const byDay = new Map()
  for (const list of lists) for (const d of list) byDay.set(d.getTime(), d)
  return [...byDay.values()].sort((a, b) => a.getTime() - b.getTime())
}

// Sum of the meters' forecasts by timestamp (community forecast = sum of members').
export async function fetchForecastForMeters(meterIds) {
  if (!Array.isArray(meterIds) || meterIds.length === 0) return null
  const forecasts = (
    await Promise.all(meterIds.map((id) => fetchForecastSeries(id).catch(() => null)))
  ).filter(Boolean)
  if (forecasts.length === 0) return null
  if (forecasts.length === 1) return forecasts[0]
  const sum = new Map()
  for (const f of forecasts) {
    f.points.forEach((p, i) => {
      const k = p.getTime()
      sum.set(k, (sum.get(k) ?? 0) + (f.data[i] ?? 0))
    })
  }
  const times = [...sum.keys()].sort((a, b) => a - b)
  return { points: times.map((t) => new Date(t)), data: times.map((t) => sum.get(t)), unit: forecasts[0].unit }
}

// Find a meter that actually has readings (the community can hold many meters,
// only some of which are populated). Returns the first with data, or the first
// meter, or null.
export async function discoverMeterId() {
  try {
    const meters = extractList(await getMeters({ limit: 50 })).filter((m) => m?.id)
    const to = new Date()
    const from = new Date(to.getTime() - 35 * 24 * 60 * 60 * 1000)
    for (const meter of meters) {
      const readings = await getMeterReadings(meter.id, {
        from: from.toISOString(),
        to: to.toISOString(),
        limit: 1,
      })
        .then(asArray)
        .catch(() => [])
      if (readings.length > 0) return meter.id
    }
    return meters[0]?.id ?? null
  } catch {
    return null
  }
}
