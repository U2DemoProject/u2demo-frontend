const API_BASE = import.meta.env.VITE_API_BASE_URL

const SESSION_KEY = 'u2demo_session'

// The API scopes community resources by an X-Community-Id header. The logged-in
// identity (role, community) lives only inside an HttpOnly cookie that JS can't
// read, and there's no /me endpoint, so for the demo the community is supplied
// via config. See INTEGRATION_NOTES.md.
const COMMUNITY_ID = import.meta.env.VITE_COMMUNITY_ID || null

export async function login({ email, password }) {
  const response = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: 'POST',
    // The API authenticates with HttpOnly cookies (access_token / refresh_token),
    // so the browser must be allowed to store and send them.
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: email, password }),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error ?? body.message ?? 'Invalid credentials.')
  }

  // The login body is just { status: "authenticated" } — no tokens, no claims.
  // The session now lives in HttpOnly cookies. Since the role isn't exposed
  // anywhere readable, we infer it by probing a manager-only endpoint.
  const role = await detectRole()

  const user = {
    name: email,
    email,
    role,
    communityId: COMMUNITY_ID,
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  return user
}

// Best-effort role detection. We can't read the role (it lives in an HttpOnly
// cookie and there's no /me endpoint), so we probe a manager-only endpoint.
// IMPORTANT: /members is NOT a manager discriminator — an EC_MEMBER can list
// members too (verified against the demo API), so probing it would misclassify
// every participant as a manager. /contracts requires PLATFORM_ADMIN or
// EC_MANAGER, so it cleanly separates the two: EC_MANAGER ⇒ 200, EC_MEMBER ⇒ 403.
// Raw fetch (not apiRequest) so a 401/403 here can't trigger the refresh/redirect
// machinery during login.
async function detectRole() {
  if (!COMMUNITY_ID) return 'participant'
  try {
    const res = await fetch(`${API_BASE}/api/v1/contracts?limit=1`, {
      method: 'GET',
      credentials: 'include',
      headers: { 'X-Community-Id': COMMUNITY_ID },
    })
    return res.ok ? 'manager' : 'participant'
  } catch {
    return 'participant'
  }
}

export async function refreshToken() {
  // The refresh_token cookie (scoped to /api/v1/auth) is sent automatically;
  // the API rotates both cookies and returns 200 with no body.
  const response = await fetch(`${API_BASE}/api/v1/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
  })

  if (!response.ok) throw new Error('Session expired. Please log in again.')
  return getCurrentUser()
}

export async function logout() {
  localStorage.removeItem(SESSION_KEY)
  try {
    await fetch(`${API_BASE}/api/v1/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    })
  } catch {
    // Clearing the local session is what matters for the UI; ignore network errors.
  }
}

export function getCurrentUser() {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}

export async function changePassword(_passwords) {
  throw new Error('Password change is managed by Keycloak — not yet integrated.')
}

export async function requestPasswordReset(_email) {
  throw new Error('Password reset is managed by Keycloak — not yet integrated.')
}

export async function resetPassword(_passwords) {
  throw new Error('Password reset is managed by Keycloak — not yet integrated.')
}
