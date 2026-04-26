export type PetSpecies = 'cat' | 'dog'
export type CottageTone = 'red' | 'yellow' | 'green' | 'pink' | 'blue'

export type MemorialPet = {
  id: string
  name: string
  species: PetSpecies
  avatarUrl?: string
  cottageImageUrl: string
  metAt: string
  departedAt: string
  flowers: number
  cottageTone: CottageTone
  memoryText: string
}
