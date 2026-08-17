import { useState } from 'react'
import { changePassword } from '../api/auth.js'
import { SavePasswordIcon } from '../components/icons.jsx'

const currentUser = {
  name: 'John Smith',
  email: 'johnsmith@gmail.com',
  phone: '+351 912345678',
  address: 'Rua Engenheiro Duarte Pacheco nº23 2ºF 2400-130 Leiria',
  community: 'Comunidade de Energia de Leiria',
}

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <AccountInformation />
      <ChangePassword />
    </div>
  )
}

function AccountInformation() {
  const leftFields = [
    { label: 'Name', value: currentUser.name },
    { label: 'Phone number', value: currentUser.phone },
    { label: 'Community', value: currentUser.community },
  ]
  const rightFields = [
    { label: 'Email', value: currentUser.email },
    { label: 'Adress', value: currentUser.address },
  ]

  return (
    <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <h2 className="text-3xl font-bold text-brand-gray-dark">Profile</h2>

      <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
        <div className="flex flex-col gap-6">
          {leftFields.map((field) => (
            <div key={field.label}>
              <p className="text-base font-semibold text-brand-gray-medium">{field.label}</p>
              <p className="mt-1 text-xl font-medium text-brand-gray-dark">{field.value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          {rightFields.map((field) => (
            <div key={field.label}>
              <p className="text-base font-semibold text-brand-gray-medium">{field.label}</p>
              <p className="mt-1 text-xl font-medium text-brand-gray-dark">{field.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setSuccess(false)

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.')
      return
    }

    setIsSubmitting(true)
    try {
      await changePassword({ currentPassword, newPassword })
      setSuccess(true)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'mt-1 block w-full rounded-lg border border-brand-gray-dark px-3 py-2 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light'

  return (
    <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <h2 className="text-3xl font-bold text-brand-gray-dark">Change password</h2>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end"
        noValidate
      >
        <div className="flex-1">
          <label htmlFor="currentPassword" className="text-base font-semibold text-brand-gray-medium">
            Current
          </label>
          <input
            id="currentPassword"
            type="password"
            autoComplete="current-password"
            required
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex-1">
          <label htmlFor="newPassword" className="text-base font-semibold text-brand-gray-medium">
            New
          </label>
          <input
            id="newPassword"
            type="password"
            autoComplete="new-password"
            required
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex-1">
          <label htmlFor="confirmPassword" className="text-base font-semibold text-brand-gray-medium">
            Confirm
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-purple-light px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-medium disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? 'Saving…' : 'Save'}
          <SavePasswordIcon className="h-4 w-4" />
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
      {success && <p className="mt-3 text-sm text-green-600">Password updated.</p>}
    </section>
  )
}
