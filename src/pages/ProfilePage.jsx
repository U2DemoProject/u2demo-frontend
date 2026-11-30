import { useEffect, useState } from 'react'
import { fetchOwnProfile } from '../utils/profileData.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import LanguageSwitcher from '../components/LanguageSwitcher.jsx'
import PasswordSection from '../components/PasswordSection.jsx'

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <AccountInformation />
      <LanguageSwitcher />
      <PasswordSection />
    </div>
  )
}

function AccountInformation() {
  const { t } = useLanguage()
  const { user } = useAuth()

  // Real profile data: the logged-in member's own record (resolved without a /me
  // endpoint — see utils/profileData.js) plus their community. Nothing is
  // fabricated; fields the API doesn't provide (phone, address) are simply absent.
  const [member, setMember] = useState(null)
  const [community, setCommunity] = useState(null)
  const [loading, setLoading] = useState(Boolean(user?.communityId))

  useEffect(() => {
    let cancelled = false
    if (!user?.communityId) {
      setLoading(false)
      return undefined
    }
    fetchOwnProfile(user)
      .then(({ member: ownMember, community: ownCommunity }) => {
        if (cancelled) return
        setMember(ownMember)
        setCommunity(ownCommunity)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [user])

  const placeholder = loading ? t('Loading…') : '—'
  const role = member?.role && member.role !== '—' ? member.role : null
  const power = member?.contractedPowerKva > 0 ? member.contractedPowerKva : null
  const contact = member?.contact && member.contact !== '—' ? member.contact : null

  const fields = [{ label: 'Name', value: member?.name || user?.name || placeholder }]
  if (user?.email && user.email.includes('@')) {
    fields.push({ label: 'Email', value: user.email })
  }
  if (role) fields.push({ label: 'Role', value: t(role) })
  fields.push({ label: 'Community', value: community?.name || placeholder })
  fields.push({ label: 'Country', value: member?.country || community?.country || placeholder })
  if (power) fields.push({ label: 'Contracted Power', value: `${power} kVA` })
  if (contact) fields.push({ label: 'Contact', value: contact })

  return (
    <section className="rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <h2 className="text-3xl font-bold text-brand-gray-dark">{t('Profile')}</h2>

      <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label}>
            <p className="text-base font-semibold text-brand-gray-medium">{t(field.label)}</p>
            <p className="mt-1 text-xl font-medium text-brand-gray-dark">{field.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

