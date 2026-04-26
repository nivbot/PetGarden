import { useMemo, useState } from 'react'
import { GardenHero } from '../components/garden/GardenHero'
import { GardenSegment } from '../components/garden/GardenSegment'
import { LoadMoreSign } from '../components/garden/LoadMoreSign'
import { memorialPets } from '../mocks/memorialPets'
import type { MemorialPet } from '../types/memorial'
import './MemorialGardenPage.css'

const PAGE_SIZE = 5

function chunkPets(pets: MemorialPet[], size: number) {
  const chunks: MemorialPet[][] = []

  for (let index = 0; index < pets.length; index += size) {
    chunks.push(pets.slice(index, index + size))
  }

  return chunks
}

export function MemorialGardenPage() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [keyword, setKeyword] = useState('')

  const filteredPets = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase()

    if (!normalizedKeyword) {
      return memorialPets
    }

    return memorialPets.filter((pet) =>
      [pet.name, pet.memoryText, pet.species].some((field) =>
        field.toLowerCase().includes(normalizedKeyword),
      ),
    )
  }, [keyword])

  const visiblePets = filteredPets.slice(0, visibleCount)
  const gardenSegments = chunkPets(visiblePets, PAGE_SIZE)
  const hasMore = visibleCount < filteredPets.length

  const handleKeywordChange = (nextKeyword: string) => {
    setKeyword(nextKeyword)
    setVisibleCount(PAGE_SIZE)
  }

  const handleLoadMore = () => {
    setVisibleCount((current) =>
      Math.min(current + PAGE_SIZE, filteredPets.length),
    )
  }

  return (
    <main className="memorial-garden-page">
      <GardenHero
        keyword={keyword}
        onKeywordChange={handleKeywordChange}
        totalCount={filteredPets.length}
      />

      <div className="memorial-garden-page__segments" aria-live="polite">
        {gardenSegments.map((pets, index) => (
          <GardenSegment
            key={`garden-segment-${index}`}
            pets={pets}
            segmentIndex={index}
          />
        ))}

        {visiblePets.length === 0 ? (
          <section className="garden-empty-state">
            <p>这条小路上暂时没有找到对应的纪念小屋。</p>
          </section>
        ) : null}
      </div>

      <LoadMoreSign
        hasMore={hasMore}
        loadedCount={visiblePets.length}
        totalCount={filteredPets.length}
        onLoadMore={handleLoadMore}
      />
    </main>
  )
}
