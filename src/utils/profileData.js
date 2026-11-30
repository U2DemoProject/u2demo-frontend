import { getCommunity, getMember, getMembers } from '../api/services.js'
import { extractList, mapCommunity, mapMember, mapMemberDetail } from '../api/adapters.js'

// Resolve the logged-in user's own member record + their community, without a
// /me endpoint (the API doesn't expose one — see INTEGRATION_NOTES.md, Q7).
//
// How "self" is identified:
//   • Participant: GET /api/v1/members is self-scoped — it returns only the
//     caller's own record (verified: a member sees 1 entry and gets 403 on any
//     other member's detail), so the single list item is them.
//   • Manager: the list returns everyone, so we fall back to the community's
//     manager_id to pick the manager's own record.
//
// Returns { member, community }, either of which may be null if unavailable.
export async function fetchOwnProfile(user) {
  const result = { member: null, community: null }
  if (!user?.communityId) return result

  const [communityRes, membersRes] = await Promise.allSettled([
    getCommunity(user.communityId),
    getMembers({ limit: 50 }),
  ])

  if (communityRes.status === 'fulfilled') {
    result.community = mapCommunity(communityRes.value)
  }

  const members =
    membersRes.status === 'fulfilled' ? extractList(membersRes.value).map(mapMember) : []

  let selfId = null
  if (members.length === 1) {
    selfId = members[0].id
  } else if (user.role === 'manager' && result.community?.managerId) {
    selfId = result.community.managerId
  }

  if (selfId) {
    try {
      // Detail adds contracted power + contact on top of the list fields.
      result.member = mapMemberDetail(await getMember(selfId))
    } catch {
      // Detail forbidden — keep the list-level fields we already have.
      result.member = members.find((m) => m.id === selfId) ?? null
    }
  }

  return result
}
