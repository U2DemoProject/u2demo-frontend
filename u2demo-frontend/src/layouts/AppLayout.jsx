import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  CloseIcon,
  DocumentIcon,
  GridIcon,
  KeyIcon,
  MenuIcon,
  TrendUpIcon,
  UserIcon,
} from '../components/icons.jsx'

const navItems = [
  { to: '/home', label: 'Dashboard', icon: GridIcon },
  { to: '/educational-tips', label: 'Education Tips', icon: TrendUpIcon },
  { to: '/invoices', label: 'Invoices', icon: DocumentIcon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
]

function PromoIllustration() {
  return (
    <svg
      width="138"
      height="124"
      viewBox="0 0 138 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto mt-8 h-24 w-full"
      aria-hidden="true"
    >
      <path d="M23.2292 22.3575C25.3383 22.3575 27.0482 20.7039 27.0482 18.6641C27.0482 16.6243 25.3383 14.9707 23.2292 14.9707C21.12 14.9707 19.4102 16.6243 19.4102 18.6641C19.4102 20.7039 21.12 22.3575 23.2292 22.3575Z" fill="url(#paint0_linear_76_1267)" />
      <path d="M36.6784 22.3575C38.7875 22.3575 40.4974 20.7039 40.4974 18.6641C40.4974 16.6243 38.7875 14.9707 36.6784 14.9707C34.5692 14.9707 32.8594 16.6243 32.8594 18.6641C32.8594 20.7039 34.5692 22.3575 36.6784 22.3575Z" fill="url(#paint1_linear_76_1267)" />
      <path d="M50.1315 22.3575C52.2407 22.3575 53.9505 20.7039 53.9505 18.6641C53.9505 16.6243 52.2407 14.9707 50.1315 14.9707C48.0223 14.9707 46.3125 16.6243 46.3125 18.6641C46.3125 20.7039 48.0223 22.3575 50.1315 22.3575Z" fill="url(#paint2_linear_76_1267)" />
      <path d="M87.9742 81.0336L100.433 120.641C101.64 124.477 107.226 124.559 108.551 120.756L114.384 104.016C114.812 102.794 115.8 101.839 117.063 101.425L134.372 95.7841C138.3 94.5024 138.22 89.1002 134.253 87.9334L93.2989 75.884C90.0357 74.9285 86.9862 77.8777 87.9742 81.0336Z" fill="url(#paint3_linear_76_1267)" />
      <path d="M81.1632 83.0366C80.0993 79.6648 80.7358 76.1047 82.9018 73.2795C85.0488 70.4819 88.4593 68.8098 92.036 68.8098C93.1618 68.8098 94.2828 68.9706 95.3753 69.2921L132.197 80.1196V17.0887C132.197 7.67156 124.265 0 114.527 0H17.67C7.9325 0 0 7.67156 0 17.0887V93.5747C0 103.038 7.9325 110.709 17.7175 110.709H89.8605L81.1632 83.0366ZM8.55 29.1244V17.0933C8.55 12.2286 12.6398 8.27334 17.67 8.27334H114.523C119.553 8.27334 123.643 12.2286 123.643 17.0933V29.1244H8.55Z" fill="url(#paint4_linear_76_1267)" />
      <defs>
        <linearGradient id="paint0_linear_76_1267" x1="23.2292" y1="14.9707" x2="23.2292" y2="22.3575" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9E1F0" stopOpacity="0.6" />
          <stop offset="1" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="paint1_linear_76_1267" x1="36.6784" y1="14.9707" x2="36.6784" y2="22.3575" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9E1F0" stopOpacity="0.6" />
          <stop offset="1" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="paint2_linear_76_1267" x1="50.1315" y1="14.9707" x2="50.1315" y2="22.3575" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9E1F0" stopOpacity="0.6" />
          <stop offset="1" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="paint3_linear_76_1267" x1="112.529" y1="75.7012" x2="112.529" y2="123.564" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9E1F0" stopOpacity="0.6" />
          <stop offset="1" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="paint4_linear_76_1267" x1="66.0986" y1="0" x2="66.0986" y2="110.709" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9E1F0" stopOpacity="0.6" />
          <stop offset="1" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function AppLayout() {
  const navigate = useNavigate()
  const [isNavOpen, setIsNavOpen] = useState(false)

  function closeNav() {
    setIsNavOpen(false)
  }

  return (
    <div className="flex h-screen bg-[#f4f4fa]">
      {isNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
          onClick={closeNav}
          aria-hidden="true"
        />
      )}

      <aside
        className={`app-scroll fixed inset-y-0 left-0 z-40 flex w-72 shrink-0 flex-col overflow-y-auto bg-white transition-transform duration-200 md:static md:z-auto md:w-56 md:translate-x-0 ${
          isNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-6">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{ background: 'linear-gradient(135deg, #e0a9c9, #7d5aa5)' }}
            >
              <KeyIcon className="h-4.5 w-4.5 text-white" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-[#5b2d86]">
              U2DEMO
            </span>
          </div>
          <button
            type="button"
            onClick={closeNav}
            aria-label="Close menu"
            className="cursor-pointer p-1 text-[#5b2d86] md:hidden"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-2 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeNav}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#5b2d86] text-white'
                    : 'text-[#5b2d86]/70 hover:bg-[#5b2d86]/10 hover:text-[#5b2d86]'
                }`
              }
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto px-4 pt-6">
          <button
            type="button"
            onClick={() => {
              closeNav()
              navigate('/login', { replace: true })
            }}
            className="w-full cursor-pointer rounded-full border-2 border-[#5b2d86] px-4 py-2.5 text-sm font-semibold text-[#5b2d86] transition-colors hover:bg-[#5b2d86]/10"
          >
            Sign out
          </button>
        </div>

        <div
          className="mx-4 my-6 rounded-2xl p-6 text-center shadow-sm"
          style={{ background: 'linear-gradient(160deg, #7d5aa5, #5080be)' }}
        >
          <p className="text-lg font-bold leading-snug text-white">
            Empowering Citizens through Energy Sharing
          </p>
          <button
            type="button"
            className="mt-4 w-full cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5b2d86] transition-colors hover:bg-white/90"
          >
            Know more
          </button>
          <PromoIllustration />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => setIsNavOpen(true)}
            aria-label="Open menu"
            className="cursor-pointer p-1 text-[#5b2d86]"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
          <span className="text-base font-extrabold tracking-tight text-[#5b2d86]">
            U2DEMO
          </span>
        </div>

        <main className="app-scroll flex flex-1 flex-col overflow-y-auto p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
