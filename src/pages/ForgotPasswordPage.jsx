import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { requestPasswordReset } from '../api/auth.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await requestPasswordReset(email)
    } catch (err) {
      console.info(`Password reset request for ${email}: ${err.message}`)
    } finally {
      setIsSubmitting(false)
    }
    // No real email/backend is wired up yet, so for this demo we go
    // straight to the reset screen instead of waiting on an email link.
    navigate('/reset-password')
  }

  return (
    <AuthLayout>
      <h1 className="text-center text-3xl font-bold text-brand-gray-dark">{t('Password recovery')}</h1>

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
            className="mt-1 block w-full rounded-lg border border-brand-gray-dark px-3 py-2.5 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-full bg-brand-purple-light px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? t('Sending…') : t('Recover password')}
        </button>

        <Link
          to="/login"
          className="block w-full cursor-pointer rounded-full border-2 border-brand-purple-light px-4 py-2.5 text-center text-sm font-semibold text-brand-purple-light transition-colors hover:bg-brand-purple-light/10"
        >
          {t('Back to login')}
        </Link>
      </form>
    </AuthLayout>
  )
}
