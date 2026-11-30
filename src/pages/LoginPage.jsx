import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'
import { EyeIcon, EyeOffIcon } from '../components/icons.jsx'

const inputClass =
  'mt-1 block w-full rounded-lg border border-brand-gray-dark px-3 py-2.5 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login: setUser } = useAuth()
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)
    try {
      const user = await login({ email, password })
      setUser(user)
      navigate(user.role === 'manager' ? '/overview' : '/home', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-center text-3xl font-bold text-brand-gray-dark">{t('Login')}</h1>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-brand-gray-medium">
            {t('Email')}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-semibold text-brand-gray-medium">
            {t('Password')}
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? t('Hide password') : t('Show password')}
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-brand-gray-medium hover:text-brand-gray-dark"
            >
              {showPassword ? <EyeOffIcon className="h-4.5 w-4.5" /> : <EyeIcon className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {t(error)}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-full bg-brand-purple-light px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? t('Logging in…') : t('Login')}
        </button>

        <p className="text-center">
          {/* Password recovery isn't available yet (no API endpoint — Keycloak), so
              the link is shown but disabled rather than leading to a fake flow. */}
          <span
            aria-disabled="true"
            className="cursor-not-allowed text-sm font-semibold text-brand-gray-medium/60"
          >
            {t('Forgot your password?')}
          </span>
        </p>
      </form>
    </AuthLayout>
  )
}
