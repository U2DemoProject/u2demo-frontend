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
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900">Profile</h2>

      <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
        <div className="flex flex-col gap-6">
          {leftFields.map((field) => (
            <div key={field.label}>
              <p className="text-sm text-gray-400">{field.label}</p>
              <p className="mt-1 text-base font-medium text-gray-900">{field.value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          {rightFields.map((field) => (
            <div key={field.label}>
              <p className="text-sm text-gray-400">{field.label}</p>
              <p className="mt-1 text-base font-medium text-gray-900">{field.value}</p>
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
    'mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 outline-none focus:border-[#7d5aa5] focus:ring-1 focus:ring-[#7d5aa5]'

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900">Change password</h2>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end"
        noValidate
      >
        <div className="flex-1">
          <label htmlFor="currentPassword" className="text-sm font-medium text-gray-700">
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
          <label htmlFor="newPassword" className="text-sm font-medium text-gray-700">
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
          <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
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
          className="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5b2d86] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4a2470] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
