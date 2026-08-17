const SLOTS_PER_DAY = 96 // 24h * 4 (15-minute intervals)

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 43758.5453
  return x - Math.floor(x)
}

function curveValue(hourOfDay, peaks, amplitude, base, seed, globalIndex) {
  let value = base
  for (const { hour: peakHour, weight, width } of peaks) {
    const diff = hourOfDay - peakHour
    value += weight * amplitude * Math.exp(-(diff * diff) / (2 * width * width))
  }
  const jitter = (pseudoRandom(globalIndex * 7.13 + seed) - 0.5) * amplitude * 0.05
  const watts = Math.max(0, value + jitter)
  // Energy for a 15-minute slot: kWh = kW * 0.25h = (W / 1000) * 0.25.
  return Math.round((watts / 4000) * 100) / 100
}

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

// A day counts as "future" only if it comes strictly after today — today
// itself is treated as historical/current, not forecast.
export function isFutureDay(date, today = new Date()) {
  return startOfDay(date).getTime() > startOfDay(today).getTime()
}

// One Date per 15-minute slot, covering every calendar day from startDate to
// endDate inclusive (both taken at day granularity).
export function buildRangePoints(startDate, endDate) {
  const points = []
  const cursor = startOfDay(startDate)
  const end = startOfDay(endDate)
  while (cursor.getTime() <= end.getTime()) {
    for (let slot = 0; slot < SLOTS_PER_DAY; slot++) {
      const point = new Date(cursor)
      point.setMinutes(slot * 15)
      points.push(point)
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return points
}

// Builds a full consumption/production series for an arbitrary date range,
// generated on the fly (not looked up), so any range the user picks works.
export function buildRangeSeries(startDate, endDate, { scale = 1, seed = 1, consumptionLabel, productionLabel }) {
  const points = buildRangePoints(startDate, endDate)
  const labels = points.map(
    (p) => `${String(p.getHours()).padStart(2, '0')}:${String(p.getMinutes()).padStart(2, '0')}`,
  )

  // Tuned so scale=1 lands around 10 kWh/day, in line with an average household.
  const consumption = points.map((p, i) =>
    curveValue(
      p.getHours() + p.getMinutes() / 60,
      [
        { hour: 8, weight: 1, width: 1.4 },
        { hour: 20, weight: 1.3, width: 2 },
      ],
      660 * scale,
      140 * scale,
      seed,
      i,
    ),
  )
  const production = points.map((p, i) =>
    curveValue(
      p.getHours() + p.getMinutes() / 60,
      [{ hour: 13, weight: 1, width: 3.2 }],
      1900 * scale,
      0,
      seed + 1,
      i,
    ),
  )

  return {
    points,
    labels,
    consumption: { label: consumptionLabel, data: consumption },
    production: { label: productionLabel, data: production },
  }
}

// Index of the first point that belongs to a future day, or -1 if none.
export function findFirstFutureIndex(points, today = new Date()) {
  return points.findIndex((point) => isFutureDay(point, today))
}

// Demo-only: restrict the date picker to a known, predictable set of days
// (yesterday/today/tomorrow) so every test run picks from the same options.
export function buildAllowedTestDates(today = new Date()) {
  const base = startOfDay(today)
  return [-1, 0, 1].map((offset) => {
    const date = new Date(base)
    date.setDate(date.getDate() + offset)
    return date
  })
}
