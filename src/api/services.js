import { apiGet, apiPatch, apiPost } from './client.js'

// --- Community ---

export function getCommunity(id) {
  return apiGet(`/api/v1/communities/${id}`)
}

// --- Members ---

export function getMembers(params = {}) {
  // params: { limit, cursor, community_id }
  return apiGet('/api/v1/members', params)
}

export function getMember(id) {
  return apiGet(`/api/v1/members/${id}`)
}

export function updateMember(id, patch) {
  return apiPatch(`/api/v1/members/${id}`, patch)
}

// --- Assets ---

export function getAssets(params = {}) {
  // params: { limit, cursor, owner_id, type }
  return apiGet('/api/v1/assets', params)
}

export function getAsset(id) {
  return apiGet(`/api/v1/assets/${id}`)
}

// --- Meters ---

export function getMeters(params = {}) {
  // params: { limit, cursor, contract_id }
  return apiGet('/api/v1/meters', params)
}

export function getMeter(id) {
  return apiGet(`/api/v1/meters/${id}`)
}

export function getMeterReadings(meterId, params = {}) {
  // params: { from, to, limit, direction }  — direction ∈ IMPORT | EXPORT
  return apiGet(`/api/v1/meters/${meterId}/readings`, params)
}

// --- Contracts ---

export function getContracts(params = {}) {
  // params: { limit, cursor, member_id, category }
  return apiGet('/api/v1/contracts', params)
}

export function getContract(id) {
  return apiGet(`/api/v1/contracts/${id}`)
}

// --- Suppliers ---

export function getSuppliers() {
  return apiGet('/api/v1/suppliers')
}

export function getSupplier(id) {
  return apiGet(`/api/v1/suppliers/${id}`)
}

// --- Forecasts ---

export function getForecasts(params = {}) {
  // params: { limit, cursor, asset_id, type }
  return apiGet('/api/v1/forecasts', params)
}

export function getForecastReadings(forecastId, params = {}) {
  // params: { from, to, limit, direction }
  return apiGet(`/api/v1/forecasts/${forecastId}/readings`, params)
}

// --- Algorithms (KPI / optimisation pipeline) ---
// The dashboard KPIs (savings, CO₂, renewable %, JFI, Gini) come from the
// HEURISTIC_BENEFIT_ALLOCATION algorithm (id 4, category BENEFIT_ALLOCATION).
// Access requires EC_MANAGER or ALGORITHM_RUNNER. The result is read from each
// execution's `outputJson` field (see getExecution), not from getExecutionResult.
// See INTEGRATION_NOTES.md for the confirmed envelope and open questions.

export function getAlgorithms() {
  return apiGet('/api/v1/algorithms/')
}

export function getAlgorithmExecutions(algId, params = {}) {
  // params: { limit, cursor }
  return apiGet(`/api/v1/algorithms/${algId}/executions`, params)
}

export function getExecution(algId, runId) {
  return apiGet(`/api/v1/algorithms/${algId}/executions/${runId}`)
}

export function createExecution(algId, input, { algRanNotifUrl } = {}) {
  // body: { input, alg_ran_notif_url? } — `input` shape is algorithm-specific
  // and not yet documented. This is a write (triggers a run); unused for now.
  return apiPost(`/api/v1/algorithms/${algId}/executions`, {
    input,
    ...(algRanNotifUrl ? { alg_ran_notif_url: algRanNotifUrl } : {}),
  })
}

export function getExecutionResult(algId, runId) {
  // POST, no body. NOTE: this endpoint requires the ALGORITHM_RUNNER role — even
  // EC_MANAGER gets 403 — so the app reads the result from the execution detail's
  // `outputJson` field (getExecution) instead. Kept for completeness / tooling.
  return apiPost(`/api/v1/algorithms/${algId}/executions/${runId}/result`, {})
}
