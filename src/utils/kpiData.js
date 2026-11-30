import {
  getAlgorithms,
  getAlgorithmExecutions,
  getExecution,
} from '../api/services.js'
import { extractList, mapKpiIndicators } from '../api/adapters.js'

// Parse a value that the API returns as a JSON *string* (e.g. execution
// inputJson / outputJson). Returns the object, or the value unchanged if it's
// already an object, or null if it can't be parsed.
function parseMaybeJson(value) {
  if (value == null) return null
  if (typeof value === 'object') return value
  if (typeof value !== 'string') return null
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

// Best-effort KPI indicators from the Benefit Allocation algorithm.
//
// Pipeline: find the HEURISTIC_BENEFIT_ALLOCATION algorithm (category
// BENEFIT_ALLOCATION) → pick its most recent COMPLETED execution → read the
// result embedded in that execution's `outputJson` → map it to indicator cards.
//
// Notes from the real API (see INTEGRATION_NOTES.md):
//   • The result is embedded as `outputJson` (a JSON *string*) on the execution
//     detail. The dedicated POST /executions/{id}/result endpoint requires the
//     ALGORITHM_RUNNER role (even EC_MANAGER gets 403), so we don't use it.
//   • Execution *list* items carry `run_id`; the execution *detail* uses `id`.
//   • The algorithm endpoints require EC_MANAGER / ALGORITHM_RUNNER, so for an
//     EC_MEMBER session getAlgorithms() 403s → this returns null (Sample data).
//   • Today the Benefit Allocation algorithm has 0 executions for the demo
//     community, so this returns null and the dashboards show sample indicators.
//     Once it has been run and mapKpiIndicators() is implemented against the real
//     outputJson shape, the cards switch to live data with no page changes.
export async function fetchKpiIndicators() {
  try {
    const algorithms = extractList(await getAlgorithms())
    const benefit = algorithms.find(
      (a) =>
        String(a.category ?? '').includes('BENEFIT') ||
        String(a.name ?? '').includes('BENEFIT'),
    )
    if (!benefit) return null

    const executions = extractList(await getAlgorithmExecutions(benefit.id, { limit: 20 }))
    if (executions.length === 0) return null

    // Prefer the most recent COMPLETED run; fall back to the newest one.
    const completed = executions.filter(
      (e) => String(e.status ?? '').toUpperCase() === 'COMPLETED',
    )
    const latest = completed[0] ?? executions[0]
    const runId = latest?.run_id ?? latest?.id
    if (!runId) return null

    const detail = await getExecution(benefit.id, runId)
    const output = parseMaybeJson(detail?.outputJson ?? detail?.output_json ?? detail?.output)
    if (!output) return null

    return mapKpiIndicators(output)
  } catch {
    return null
  }
}
