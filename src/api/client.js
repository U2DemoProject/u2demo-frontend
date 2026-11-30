import { getCurrentUser, refreshToken, logout } from './auth.js'

const API_BASE = import.meta.env.VITE_API_BASE_URL

let isRefreshing = false
let refreshQueue = []

function drainQueue(error) {
  refreshQueue.forEach((cb) => cb(error))
  refreshQueue = []
}

export async function apiRequest(path, options = {}) {
  const user = getCurrentUser()

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  // Community-scoped endpoints require this header; the value comes from config
  // (the identity cookie is HttpOnly, so the community id can't be read here).
  if (user?.communityId) {
    headers['X-Community-Id'] = user.communityId
  }

  // Auth is cookie-based (HttpOnly access_token / refresh_token), so every
  // request must carry the cookies — no Authorization header is used.
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers,
  })

  // Access cookie expired — refresh once (rotating the cookies), then retry. The
  // `_retry` guard means a request is only retried a single time, so a persistent
  // 401 (e.g. an authorization failure, not an expiry) can't loop forever.
  if (response.status === 401 && !options._retry) {
    if (isRefreshing) {
      // A refresh is already in flight (another request started it) — wait for
      // its outcome, then retry this one.
      await new Promise((resolve, reject) => {
        refreshQueue.push((err) => (err ? reject(err) : resolve()))
      })
      return apiRequest(path, { ...options, _retry: true })
    }

    isRefreshing = true
    try {
      await refreshToken()
      isRefreshing = false
      drainQueue(null)
    } catch (err) {
      isRefreshing = false
      drainQueue(err)
      await logout()
      window.location.href = '/login'
      throw err
    }
    // This request drove the refresh — retry it directly (do not re-enqueue, or
    // it would wait on a queue that has already been drained).
    return apiRequest(path, { ...options, _retry: true })
  }

  return response
}

export async function apiGet(path, params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null),
  ).toString()
  const url = query ? `${path}?${query}` : path
  const response = await apiRequest(url, { method: 'GET' })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.message ?? `Request failed (${response.status})`)
  }

  return response.json()
}

export async function apiPost(path, body) {
  const response = await apiRequest(path, {
    method: 'POST',
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const b = await response.json().catch(() => ({}))
    throw new Error(b.message ?? `Request failed (${response.status})`)
  }

  return response.json()
}

export async function apiPatch(path, body) {
  const response = await apiRequest(path, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/merge-patch+json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const b = await response.json().catch(() => ({}))
    throw new Error(b.message ?? `Request failed (${response.status})`)
  }

  return response.json()
}
