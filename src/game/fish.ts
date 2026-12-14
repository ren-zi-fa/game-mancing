export type FishId = 'mas' | 'torut' | 'buntal' | 'koi' | 'piranha'
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic'

export interface FishSpecies {
  id: FishId
  name: string
  latin: string
  image: string
  rarity: Rarity
  basePoints: number
  strength: number
  minKg: number
  maxKg: number
  spawn: number
  hint: string
}

export interface RarityMeta {
  label: string
  color: string
  stars: number
}

export const RARITY: Record<Rarity, RarityMeta> = {
  common: { label: 'Umum', color: '#9fd8a8', stars: 1 },
  uncommon: { label: 'Langka Muda', color: '#72c7e8', stars: 2 },
  rare: { label: 'Langka', color: '#c99cff', stars: 3 },
  epic: { label: 'Epik', color: '#ff9a6b', stars: 4 },
}

export const FISH: FishSpecies[] = [
  {
    id: 'mas',
    name: 'Ikan Mas',
    latin: 'Carassius auratus',
    image: '/assets-game/fish/mas.png',
    rarity: 'common',
    basePoints: 10,
    strength: 0.9,
    minKg: 0.3,
    maxKg: 1.6,
    spawn: 38,
    hint: 'Rajin menempel di dekat permukaan. Cocok buat pemanasan.',
  },
  {
    id: 'torut',
    name: 'Ikan Torut',
    latin: 'Oncorhynchus mykiss',
    image: '/assets-game/fish/torut.png',
    rarity: 'uncommon',
    basePoints: 25,
    strength: 1.1,
    minKg: 0.6,
    maxKg: 2.8,
    spawn: 27,
    hint: 'Suka meloncat dan meronta. Lepas tali saat tegangan naik.',
  },
  {
    id: 'buntal',
    name: 'Ikan Buntal',
    latin: 'Tetraodontidae',
    image: '/assets-game/fish/buntal.png',
    rarity: 'rare',
    basePoints: 40,
    strength: 1.45,
    minKg: 0.3,
    maxKg: 1.4,
    spawn: 16,
    hint: 'Menggembung jadi bulat! Tarikannya pendek tapi kuat.',
  },
  {
    id: 'koi',
    name: 'Ikan Koi',
    latin: 'Cyprinus rubrofuscus',
    image: '/assets-game/fish/koi.png',
    rarity: 'rare',
    basePoints: 60,
    strength: 1.2,
    minKg: 1,
    maxKg: 4.2,
    spawn: 13,
    hint: 'Penghuni paling mahal di danau. Butuh lemparan jauh.',
  },
  {
    id: 'piranha',
    name: 'Ikan Piranha',
    latin: 'Pygocentrus nattereri',
    image: '/assets-game/fish/piranha.png',
    rarity: 'epic',
    basePoints: 100,
    strength: 1.7,
    minKg: 0.5,
    maxKg: 2.2,
    spawn: 6,
    hint: 'Giginya tajam! Tarikan paling ganas di danau senja.',
  },
]

export const fishById: Record<FishId, FishSpecies> = FISH.reduce(
  (map, fish) => {
    map[fish.id] = fish
    return map
  },
  {} as Record<FishId, FishSpecies>,
)

/** Cast power shifts the roll toward rarer fish, so a good cast feels rewarding. */
export function pickFish(power: number): FishSpecies {
  const rareBoost = 1 + Math.max(0, Math.min(1, power)) * 1.25
  const weights = FISH.map((fish) =>
    fish.rarity === 'rare' || fish.rarity === 'epic'
      ? fish.spawn * rareBoost
      : fish.spawn,
  )
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  let roll = Math.random() * total
  for (let index = 0; index < FISH.length; index += 1) {
    roll -= weights[index]
    if (roll <= 0) return FISH[index]
  }
  return FISH[0]
}

export function rollKg(fish: FishSpecies): number {
  const t = Math.pow(Math.random(), 1.55)
  const kg = fish.minKg + t * (fish.maxKg - fish.minKg)
  return Math.round(kg * 10) / 10
}

export function calcPoints(fish: FishSpecies, kg: number): number {
  const span = Math.max(0.1, fish.maxKg - fish.minKg)
  const ratio = Math.max(0, Math.min(1, (kg - fish.minKg) / span))
  return Math.max(5, Math.round(fish.basePoints * (0.85 + ratio * 0.55)))
}
