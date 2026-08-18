function pseudoRandom(seed) {
  const x = Math.sin(seed) * 43758.5453
  return x - Math.floor(x)
}

const FIRST_NAMES = [
  'João', 'Albertino', 'Josefina', 'Miguel', 'António', 'Jorge', 'Nuno',
  'Mafalda', 'Vítor', 'Joana', 'Ricardo', 'Beatriz', 'Fernando', 'Catarina',
  'Paulo', 'Inês', 'Rui', 'Marta', 'Hugo', 'Teresa',
]

const LAST_NAMES = [
  'Carvalho', 'Santos', 'Vidal', 'Cardoso', 'Numeiro', 'Duarte', 'Vitória',
  'Ansião', 'Ferreira', 'Gonçalves', 'Pereira', 'Costa', 'Martins', 'Rocha',
  'Lopes', 'Correia', 'Ribeiro', 'Fonseca', 'Teixeira', 'Marques',
]

const ROLES = ['Consumer', 'Consumer', 'Consumer', 'Prosumer']
const SUPPLIERS = ['Lumeira', 'Voltana', 'Solvera', 'Amperix']
const CONTRACTED_POWER_KVA = [3.45, 6.9, 10.35, 20.7]

const PARTICIPANT_COUNT = 52

function buildDeliveryCode(index) {
  const digits = String(2123456789012 + index * 137).padStart(13, '0')
  const suffix = String.fromCharCode(65 + (index % 26), 65 + ((index * 3) % 26))
  return `PT000${digits}${suffix}`
}

export const participants = Array.from({ length: PARTICIPANT_COUNT }, (_, i) => {
  const firstName = FIRST_NAMES[i % FIRST_NAMES.length]
  const lastName = LAST_NAMES[(i * 3 + 1) % LAST_NAMES.length]
  return {
    id: `participant-${i + 1}`,
    name: `${firstName} ${lastName}`,
    deliveryCode: buildDeliveryCode(i),
    role: ROLES[i % ROLES.length],
    supplier: SUPPLIERS[(i * 2 + 1) % SUPPLIERS.length],
    contractedPowerKva: CONTRACTED_POWER_KVA[i % CONTRACTED_POWER_KVA.length],
    invoiceCount: 1 + Math.floor(pseudoRandom(i * 9.17 + 3) * 24),
    // Individual seed/scale for this participant's mock consumption/production curve.
    energySeed: i * 13 + 5,
    energyScale: 0.6 + pseudoRandom(i * 4.21) * 0.8,
  }
})
