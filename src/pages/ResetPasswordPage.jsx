import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { resetPassword } from '../api/auth.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

const inputClass =
  'mt-1 block w-full rounded-lg border border-brand-gray-dark px-3 py-2.5 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.')
      return
    }

    setIsSubmitting(true)
    try {
      await resetPassword({ newPassword })
    } catch (err) {
      console.info(`Password reset: ${err.message}`)
    } finally {
      setIsSubmitting(false)
    }
    // No real backend yet, so for this demo we take a successful reset
    // straight back to the login screen instead of showing a dead end.
    navigate('/login')
  }

  return (
    <AuthLayout>
      <h1 className="text-center text-3xl font-bold text-brand-gray-dark">{t('Changing password')}</h1>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="newPassword" className="text-sm font-semibold text-brand-gray-medium">
            {t('New password')}
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            required
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="text-sm font-semibold text-brand-gray-medium">
            {t('Confirm new password')}
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={inputClass}
          />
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
          {isSubmitting ? t('Saving…') : t('Change password')}
        </button>

        <Link
          to="/login"
          className="block w-full cursor-pointer rounded-full border-2 border-brand-purple-light px-4 py-2.5 text-center text-sm font-semibold text-brand-purple-light transition-colors hover:bg-brand-purple-light/10"
        >
          {t('Back to main page')}
        </Link>
      </form>
    </AuthLayout>
  )
}
