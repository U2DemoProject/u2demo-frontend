import { getAssets, getMembers } from '../api/services.js'
import { extractList } from '../api/adapters.js'
import { meterHasData } from './realEnergyData.js'

// Distinct meter ids referenced by the community's assets.
//
// Why assets and not GET /meters: the raw meters list is polluted (the demo
// returns ~1400 rows, mostly duplicates / forecast-model phantoms), so summing it
// would multiply-count. The real member meters are the ones their assets point to
// (asset.ownerID = member, asset.meterID = that member's meter). See
// INTEGRATION_NOTES.md.
function meterIdsFromAssets(assets) {
  const ids = new Set()
  for (const asset of assets) {
    const meterId = asset.meterID ?? asset.meter_id
    if (meterId) ids.add(meterId)
  }
  return [...ids]
}

// All distinct meters in the community (the sum of these is the community total).
export async function resolveCommunityMeterIds() {
  try {
    return meterIdsFromAssets(extractList(await getAssets({ limit: 500 })))
  } catch {
    return []
  }
}

// Participants (members) that actually have meter data — the only ones worth
// offering in the per-participant view, so even in production a member with
// nothing to show can't be selected. Returns [{ id, name, role, meterIds }].
export async function resolveParticipantsWithData() {
  try {
    const [members, assets] = await Promise.all([
      getMembers({ limit: 200 }).then(extractList).catch(() => []),
      getAssets({ limit: 500 }).then(extractList).catch(() => []),
    ])

    const metersByMember = new Map()
    for (const asset of assets) {
      const owner = asset.ownerID ?? asset.owner_id
      const meter = asset.meterID ?? asset.meter_id
      if (!owner || !meter) continue
      if (!metersByMember.has(owner)) metersByMember.set(owner, new Set())
      metersByMember.get(owner).add(meter)
    }

    // Probe each distinct meter once for data.
    const allMeters = [...new Set([...metersByMember.values()].flatMap((s) => [...s]))]
    const withData = new Set()
    await Promise.all(
      allMeters.map(async (id) => {
        if (await meterHasData(id)) withData.add(id)
      }),
    )

    const result = []
    for (const member of members) {
      const meters = [...(metersByMember.get(member.id) ?? [])].filter((id) => withData.has(id))
      if (meters.length > 0) {
        result.push({ id: member.id, name: member.name ?? 'Unknown', role: member.role, meterIds: meters })
      }
    }
    return result
  } catch {
    return []
  }
}

// Meters owned by a specific member (their assets' meters). Enables showing one
// participant's real series (used by the per-participant view once enabled).
export async function resolveMemberMeterIds(memberId) {
  if (!memberId) return []
  try {
    return meterIdsFromAssets(extractList(await getAssets({ owner_id: memberId, limit: 200 })))
  } catch {
    return []
  }
}

// Raw assets owned by the logged-in member (for the "My installation" card).
// Same self-resolution as resolveOwnMeterIds; returns [] for a manager.
export async function resolveOwnAssets(user) {
  try {
    const members = extractList(await getMembers({ limit: 50 }))
    if (members.length !== 1) return []
    const selfId = members[0].id
    if (!selfId) return []
    return extractList(await getAssets({ owner_id: selfId, limit: 200 }))
  } catch {
    return []
  }
}

// Meters owned by the logged-in member (their own assets' meters).
// A participant's GET /members is self-scoped, so the single list item is them.
// A manager's list isn't scoped (no single household to attribute), so this
// returns [] and the individual view shows its empty state for a manager.
export async function resolveOwnMeterIds(user) {
  try {
    const members = extractList(await getMembers({ limit: 50 }))
    if (members.length !== 1) return []
    return resolveMemberMeterIds(members[0].id)
  } catch {
    return []
  }
}
