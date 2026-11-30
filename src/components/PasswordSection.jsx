import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { SavePasswordIcon } from './icons.jsx'

// Change-password form. The backend API has no password endpoint (password
// changes belong to Keycloak — confirmed against /swagger/doc.json), so the
// fields are shown but the submit button stays disabled until it's integrated.
const SUBMIT_ENABLED = false

const inputClass =
  'mt-1 block w-full rounded-lg border border-brand-gray-dark px-3 py-2 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light'

export default function PasswordSection() {
  const { t } = useLanguage()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  return (
    <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-brand-gray-dark sm:text-3xl">{t('Change password')}</h2>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end"
        noValidate
      >
        <div className="flex-1">
          <label htmlFor="currentPassword" className="text-base font-semibold text-brand-gray-medium">
            {t('Current')}
          </label>
          <input
            id="currentPassword"
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex-1">
          <label htmlFor="newPassword" className="text-base font-semibold text-brand-gray-medium">
            {t('New')}
          </label>
          <input
            id="newPassword"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex-1">
          <label htmlFor="confirmPassword" className="text-base font-semibold text-brand-gray-medium">
            {t('Confirm')}
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={!SUBMIT_ENABLED}
          className="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-purple-light px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand-purple-light sm:w-auto"
        >
          {t('Save')}
          <SavePasswordIcon className="h-4 w-4" />
        </button>
      </form>
    </section>
  )
}
