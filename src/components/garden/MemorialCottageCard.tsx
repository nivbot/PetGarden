import { publicAsset } from '../../utils/assets'
import type { MemorialPet } from '../../types/memorial'
import './MemorialCottageCard.css'

type MemorialCottageCardProps = {
  pet: MemorialPet
  placement: 'left' | 'right'
}

export function MemorialCottageCard({
  pet,
  placement,
}: MemorialCottageCardProps) {
  return (
    <article
      className={`memorial-cottage-card memorial-cottage-card--${placement} memorial-cottage-card--${pet.cottageTone}`}
    >
      <img
        className="memorial-cottage-card__cottage-art"
        src={publicAsset(pet.cottageImageUrl)}
        alt=""
        aria-hidden="true"
      />

      <div className="memorial-cottage-card__body">
        {pet.avatarUrl ? (
          <img
            className="memorial-cottage-card__avatar"
            src={publicAsset(pet.avatarUrl)}
            alt={`${pet.name}的头像`}
          />
        ) : (
          <div
            className="memorial-cottage-card__avatar memorial-cottage-card__avatar--initial"
            aria-label={`${pet.name}的头像`}
            role="img"
          >
            {pet.species === 'cat' ? '猫' : '狗'}
          </div>
        )}

        <div className="memorial-cottage-card__content">
          <div className="memorial-cottage-card__title-row">
            <h2>{pet.name}</h2>
            <span>{pet.species === 'cat' ? '猫咪' : '狗狗'}</span>
          </div>

          <p className="memorial-cottage-card__memory">{pet.memoryText}</p>

          <dl className="memorial-cottage-card__dates">
            <div>
              <dt>相遇</dt>
              <dd>{pet.metAt}</dd>
            </div>
            <div>
              <dt>离开</dt>
              <dd>{pet.departedAt}</dd>
            </div>
          </dl>

          <div className="memorial-cottage-card__footer">
            <span className="memorial-cottage-card__flowers">
              鲜花 {pet.flowers.toLocaleString('zh-CN')}
            </span>
            <button type="button">点击查看</button>
          </div>
        </div>
      </div>
    </article>
  )
}
