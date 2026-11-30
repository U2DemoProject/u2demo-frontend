import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import AppLayout from '../layouts/AppLayout.jsx'

// Where a logged-in user lands by default, based on their role.
export function defaultRouteFor(user) {
  return user?.role === 'manager' ? '/overview' : '/home'
}

// Guards the app shell: no session → go to /login; otherwise render the layout
// (which renders the matched child route via <Outlet/>).
export function ProtectedLayout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <AppLayout />
}

// For the auth pages: an already-signed-in user shouldn't see /login — send them
// straight to their dashboard.
export function RedirectIfAuthed({ children }) {
  const { user } = useAuth()
  if (user) return <Navigate to={defaultRouteFor(user)} replace />
  return children
}

// Root and unknown paths: route by auth state instead of always dumping to /login.
export function RootRedirect() {
  const { user } = useAuth()
  return <Navigate to={user ? defaultRouteFor(user) : '/login'} replace />
}
