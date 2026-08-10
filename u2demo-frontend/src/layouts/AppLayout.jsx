import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/home', label: 'Home' },
  { to: '/educational-tips', label: 'Educational Tips' },
  { to: '/invoices', label: 'Invoices' },
]

export default function AppLayout() {
  const navigate = useNavigate()

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="flex w-56 shrink-0 flex-col overflow-y-auto border-r border-gray-200 bg-white">
        <div className="px-4 py-5 text-lg font-semibold text-gray-900">
          u2demo
        </div>

        <nav className="flex flex-col gap-1 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={() => navigate('/login', { replace: true })}
            className="rounded-md px-3 py-2 text-left text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            Sign out
          </button>
        </nav>

        <div className="mx-2 mt-4 rounded-lg bg-indigo-50 p-4">
          <p className="text-sm font-medium text-indigo-900">
            Empowering citizens through energy sharing.
          </p>
          <button
            type="button"
            className="mt-3 rounded-md border border-indigo-200 bg-white px-3 py-1.5 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-100"
          >
            Learn more
          </button>
        </div>

        <div className="mt-auto border-t border-gray-200 p-2">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600">
              JD
            </span>
            Profile
          </NavLink>
        </div>
      </aside>

      <main className="flex flex-1 flex-col overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}
