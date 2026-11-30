export function extractList(response) {
  if (Array.isArray(response)) return response;
  return (
    response?.items ??
    response?.data ??
    response?.results ??
    response?.content ??
    []
  );
}

export function getTotal(response, fallbackList) {
  return response?.total ?? (fallbackList ?? extractList(response)).length;
}

export function mapMember(member = {}) {
  return {
    id: member.id ?? member.member_id ?? crypto.randomUUID(),
    name: member.name ?? "Unknown",
    role: member.role ?? "—",
    country: member.country ?? "—",
  };
}

export function mapMemberDetail(member = {}) {
  const power = Number(
    member.contracted_power_kva ?? member.contractedPowerKva ?? 0,
  );
  return {
    id: member.id,
    name: member.name ?? "Unknown",
    role: member.role ?? "—",
    country: member.country ?? "—",
    communityId: member.community_id ?? null,
    contact: member.contact ?? "—",
    contractedPowerKva: Number.isFinite(power) ? power : 0,
  };
}

export function mapCommunity(community = {}) {
  const meta = community.meta ?? {};
  return {
    country: community.country ?? "—",
    name: community.name ?? "—",
    startDate: formatDate(community.start_date ?? community.startDate),
    governance: community.governance ?? "—",
    managerId: community.manager_id ?? null,
    participants:
      meta.participant_count ??
      meta.member_count ??
      community.participant_count ??
      "—",
  };
}

const ASSET_KINDS = {
  solar: ["solar", "pv", "photovoltaic"],
  battery: ["battery", "storage", "bess"],
  evCharger: ["ev_charger", "evse", "charger", "charge_point"],
  heatPump: ["heat_pump", "heatpump"],
};

function assetKind(asset) {
  const t = String(
    asset.type ?? asset.attrs?.type ?? asset.category ?? "",
  ).toLowerCase();
  for (const [kind, names] of Object.entries(ASSET_KINDS)) {
    if (names.some((n) => t.includes(n))) return kind;
  }
  return "other";
}

function assetCapacity(asset) {
  const a = asset.attrs ?? {};

  const n = Number(
    asset.rated_capacity ??
      asset.p_max_kw ??
      a.capacity ??
      a.capacity_kwp ??
      a.capacity_kwh ??
      a.power ??
      a.kwp ??
      a.kwh ??
      0,
  );
  return Number.isFinite(n) ? n : 0;
}

function formatPower(kw, powerUnit, bigUnit) {
  if (!kw) return "—";
  return kw >= 1000
    ? `${(kw / 1000).toFixed(2)} ${bigUnit}`
    : `${kw.toFixed(0)} ${powerUnit}`;
}

export function summarizeAssets(list = []) {
  const groups = { solar: [], battery: [], evCharger: [], heatPump: [] };
  for (const asset of list) {
    const kind = assetKind(asset);
    if (groups[kind]) groups[kind].push(asset);
  }
  const sum = (arr) => arr.reduce((total, a) => total + assetCapacity(a), 0);
  return {
    solarSystems: {
      count: groups.solar.length,
      capacity: formatPower(sum(groups.solar), "kWp", "MWp"),
    },
    batterySystems: {
      count: groups.battery.length,
      capacity: formatPower(sum(groups.battery), "kWh", "MWh"),
    },
    evChargers: groups.evCharger.length,
    heatPumps: groups.heatPump.length,
  };
}

// Owned equipment for the "My installation" card. Reads capacity from the real
// asset fields (rated_capacity / p_max_kw — these sit on the asset, not in attrs)
// and keeps only generation/storage/flexible equipment, not the consumption load.
export function mapInstallationAssets(list = []) {
  const EQUIPMENT = new Set(["solar", "battery", "evCharger", "heatPump"]);
  return list
    .map((asset) => {
      const rated = Number(asset.rated_capacity ?? asset.ratedCapacity ?? 0);
      const power = Number(asset.p_max_kw ?? asset.pMaxKw ?? 0);
      return {
        id: asset.id,
        name: asset.name ?? "—",
        kind: assetKind(asset),
        ratedCapacity: Number.isFinite(rated) ? rated : 0,
        powerKw: Number.isFinite(power) ? power : 0,
      };
    })
    .filter((a) => EQUIPMENT.has(a.kind));
}

// --- Meter readings (consumption / production time series) ----------------
// GET /api/v1/meters/{id}/readings → array<{ time, value }>, requested per
// `direction`: IMPORT = consumption, EXPORT = production. We align both
// directions on the union of timestamps and produce the same shape the chart's
// mock generator returns ({ points, labels, consumption, production }).
export function mapReadings(importReadings = [], exportReadings = []) {
  const byTime = new Map();
  const add = (readings, key) => {
    for (const r of readings) {
      const ts = new Date(r.time ?? r.timestamp).getTime();
      if (Number.isNaN(ts)) continue;
      const slot = byTime.get(ts) ?? { consumption: 0, production: 0 };
      slot[key] = Number(r.value ?? r.reading ?? 0) || 0;
      byTime.set(ts, slot);
    }
  };
  add(importReadings, "consumption");
  add(exportReadings, "production");

  const times = [...byTime.keys()].sort((a, b) => a - b);
  const points = times.map((t) => new Date(t));
  const labels = points.map(
    (p) =>
      `${String(p.getHours()).padStart(2, "0")}:${String(p.getMinutes()).padStart(2, "0")}`,
  );
  return {
    points,
    labels,
    consumption: { data: times.map((t) => byTime.get(t).consumption) },
    production: { data: times.map((t) => byTime.get(t).production) },
  };
}

// --- KPI indicators ------------------------------------------------------
// Maps a Benefit Allocation algorithm `result` into the indicator-card shape the
// dashboards render: [{ title, since, metrics: [{ text, description, color, info? }] }].
//
// NOT YET IMPLEMENTED: the result shape is an untyped `object` in the API spec and
// no executions exist yet (see INTEGRATION_NOTES.md, Q3). Returns null so callers
// fall back to the sample indicators. When Exaion provides a sample `result`,
// fill this in — expected KPIs: savings (€/kWh), CO₂ avoided, renewable %, Jain's
// Fairness Index, Gini — and the dashboards light up with no further wiring.
export function mapKpiIndicators(result) {
  if (!result || typeof result !== "object") return null;
  // TODO(exaion-result-shape): map result → indicator cards.
  return null;
}

// --- Helpers -------------------------------------------------------------
// Accepts ISO or already-formatted strings; renders dd-mm-yyyy when parseable.
function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
}
