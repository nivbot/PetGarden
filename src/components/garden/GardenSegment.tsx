import type { CSSProperties } from 'react'
import { publicAsset } from '../../utils/assets'
import type { MemorialPet } from '../../types/memorial'
import { MemorialCottageCard } from './MemorialCottageCard'
import './GardenSegment.css'

type GardenSegmentProps = {
  pets: MemorialPet[]
  segmentIndex: number
}

export function GardenSegment({ pets, segmentIndex }: GardenSegmentProps) {
  const backgroundName = [
    'garden_segment_a.png',
    'garden_segment_b.png',
    'garden_segment_c.png',
  ][segmentIndex % 3]

  const assetVars = {
    '--segment-bg': `url("${publicAsset(`assets/backgrounds/${backgroundName}`)}")`,
  } as CSSProperties

  return (
    <section
      className="garden-segment"
      style={assetVars}
      aria-label={`花园第 ${segmentIndex + 1} 段`}
    >
      <div className="garden-segment__background" aria-hidden="true">
        <div className="garden-segment__wash" />
      </div>

      <div className="garden-segment__cards">
        {pets.map((pet, index) => (
          <MemorialCottageCard
            key={pet.id}
            pet={pet}
            placement={(index + segmentIndex) % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
    </section>
  )
}
