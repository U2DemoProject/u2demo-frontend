// Demo-only: no real backend yet, so login is simulated against these two
// known accounts — one community manager, one community participant.
const MOCK_USERS = [
  {
    email: "manager@u2demo.com",
    role: "manager",
    name: "Community Manager",
  },
  {
    email: "participant@u2demo.com",
    role: "participant",
    name: "Community Participant",
  },
];

const SESSION_KEY = "u2demo_session";

export async function login({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = MOCK_USERS.find(
    (candidate) => candidate.email === normalizedEmail,
  );

  if (!user) {
    throw new Error("No account found for this email address.");
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function getCurrentUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export async function changePassword(_passwords) {
  throw new Error("Auth API is not yet available — backend not integrated.");
}

export async function requestPasswordReset(_email) {
  throw new Error("Auth API is not yet available — backend not integrated.");
}

export async function resetPassword(_passwords) {
  throw new Error("Auth API is not yet available — backend not integrated.");
}
