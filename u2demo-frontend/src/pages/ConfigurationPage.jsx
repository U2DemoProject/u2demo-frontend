import { useState } from 'react'
import { changePassword } from '../api/auth.js'
import { SavePasswordIcon } from '../components/icons.jsx'
import InfoField from '../components/InfoField.jsx'
import logoUrl from '../assets/logo.svg'
import { communityInfo, installedAssets, managerProfile } from '../data/mockCommunity.js'

const inputClass =
  'mt-1 block w-full rounded-lg border border-brand-gray-dark px-3 py-2 text-sm text-brand-gray-dark outline-none focus:border-brand-purple-light focus:ring-1 focus:ring-brand-purple-light'

export default function ConfigurationPage() {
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

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">Community Information</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <InfoField label="Country" value={communityInfo.country} />
          <InfoField label="Name" value={communityInfo.name} />
          <InfoField label="Start date" value={communityInfo.startDate} />
          <InfoField label="Participants" value={communityInfo.participants} />
        </div>
      </section>

      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">Installed assets</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <InfoField
            label="Solar PV systems"
            value={`${installedAssets.solarSystems.count} | ${installedAssets.solarSystems.capacity}`}
          />
          <InfoField
            label="Battery storage systems"
            value={`${installedAssets.batterySystems.count} | ${installedAssets.batterySystems.capacity}`}
          />
          <InfoField label="EV chargers" value={installedAssets.evChargers} />
          <InfoField label="Heat pumps" value={installedAssets.heatPumps} />
        </div>
      </section>

      <div
        className="flex items-center justify-between gap-4 rounded-2xl px-6 py-6 shadow-sm"
        style={{ background: 'linear-gradient(to right, #8159a4, #4b8cc6)' }}
      >
        <img src={logoUrl} alt="U2DEMO" className="h-8 w-auto brightness-0 invert" />
        <p className="text-right text-base font-bold text-white sm:text-lg">
          Empowering Citizens through Energy Sharing
        </p>
      </div>

      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">My profile</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <InfoField label="Name" value={managerProfile.name} />
          <InfoField label="Email" value={managerProfile.email} />
          <InfoField label="Phone number" value={managerProfile.phone} />
          <InfoField label="Role" value={managerProfile.role} />
        </div>
      </section>

      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">Change password</h2>
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end"
          noValidate
        >
          <div className="flex-1">
            <label
              htmlFor="configCurrentPassword"
              className="text-sm font-semibold text-brand-gray-medium"
            >
              Current
            </label>
            <input
              id="configCurrentPassword"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex-1">
            <label
              htmlFor="configNewPassword"
              className="text-sm font-semibold text-brand-gray-medium"
            >
              New
            </label>
            <input
              id="configNewPassword"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex-1">
            <label
              htmlFor="configConfirmPassword"
              className="text-sm font-semibold text-brand-gray-medium"
            >
              Confirm
            </label>
            <input
              id="configConfirmPassword"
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
    </div>
  )
}
