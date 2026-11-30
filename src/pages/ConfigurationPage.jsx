import { useEffect, useState } from 'react'
import { getCommunity, getAssets, getMembers } from '../api/services.js'
import { extractList, mapCommunity, summarizeAssets } from '../api/adapters.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import InfoField from '../components/InfoField.jsx'
import LanguageSwitcher from '../components/LanguageSwitcher.jsx'
import PasswordSection from '../components/PasswordSection.jsx'
import logoUrl from '../assets/logo.svg'

export default function ConfigurationPage() {
  const { user } = useAuth()
  const { t } = useLanguage()

  // Community + assets come from the API; the manager's own profile comes from
  // the logged-in session.
  const [communityInfo, setCommunityInfo] = useState(null)
  const [installedAssets, setInstalledAssets] = useState(null)
  const [dataError, setDataError] = useState(null)

  useEffect(() => {
    let cancelled = false
    if (!user?.communityId) {
      setDataError('No community is linked to this session.')
      return
    }

    async function load() {
      setDataError(null)
      // Load independently so one failing endpoint doesn't blank out the others.
      const [communityRes, assetsRes, membersRes] = await Promise.allSettled([
        getCommunity(user.communityId),
        getAssets({ limit: 500 }),
        getMembers({ limit: 500 }),
      ])
      if (cancelled) return

      if (communityRes.status === 'fulfilled') {
        const info = mapCommunity(communityRes.value)
        // Real participant count = members excluding the manager (the community
        // schema has no count field, so we derive it from GET /members).
        if (membersRes.status === 'fulfilled') {
          const count = extractList(membersRes.value).filter(
            (m) => String(m.role ?? '').toUpperCase() !== 'MANAGER',
          ).length
          info.participants = count
        }
        setCommunityInfo(info)
      }
      if (assetsRes.status === 'fulfilled') {
        setInstalledAssets(summarizeAssets(extractList(assetsRes.value)))
      }
      if (communityRes.status === 'rejected' && assetsRes.status === 'rejected') {
        setDataError(communityRes.reason?.message ?? 'Failed to load community data.')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [user?.communityId])

  return (
    <div className="flex flex-col gap-6">
      {dataError && (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {t('Could not load community data: {error}', { error: t(dataError) })}
        </p>
      )}

      <LanguageSwitcher />

      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">{t('Community Information')}</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <InfoField label={t('Country')} value={communityInfo?.country ?? '…'} />
          <InfoField label={t('Name')} value={communityInfo?.name ?? '…'} />
          <InfoField label={t('Start date')} value={communityInfo?.startDate ?? '…'} />
          <InfoField label={t('Participants')} value={communityInfo?.participants ?? '…'} />
        </div>
      </section>

      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">{t('Installed assets')}</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <InfoField
            label={t('Solar PV systems')}
            value={
              installedAssets
                ? `${installedAssets.solarSystems.count} | ${installedAssets.solarSystems.capacity}`
                : '…'
            }
          />
          <InfoField
            label={t('Battery storage systems')}
            value={
              installedAssets
                ? `${installedAssets.batterySystems.count} | ${installedAssets.batterySystems.capacity}`
                : '…'
            }
          />
          <InfoField label={t('EV chargers')} value={installedAssets?.evChargers ?? '…'} />
          <InfoField label={t('Heat pumps')} value={installedAssets?.heatPumps ?? '…'} />
        </div>
      </section>

      <div
        className="flex items-center justify-between gap-4 rounded-2xl px-6 py-6 shadow-sm"
        style={{ background: 'linear-gradient(to right, #8159a4, #4b8cc6)' }}
      >
        <img src={logoUrl} alt="U2DEMO" className="h-8 w-auto brightness-0 invert" />
        <p className="text-right text-base font-bold text-white sm:text-lg">
          {t('Empowering Citizens through Energy Sharing')}
        </p>
      </div>

      <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-black">{t('My profile')}</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <InfoField label={t('Name')} value={user?.name ?? '—'} />
          <InfoField label={t('Email')} value={user?.email ?? '—'} />
          <InfoField label={t('Role')} value={user?.role ? t(user.role) : '—'} />
        </div>
      </section>

      <PasswordSection />
    </div>
  )
}
