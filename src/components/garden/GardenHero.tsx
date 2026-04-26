import type { CSSProperties } from 'react'
import { publicAsset } from '../../utils/assets'
import './GardenHero.css'

type GardenHeroProps = {
  keyword: string
  totalCount: number
  onKeywordChange: (keyword: string) => void
}

export function GardenHero({
  keyword,
  totalCount,
  onKeywordChange,
}: GardenHeroProps) {
  const heroVars = {
    '--hero-bg': `url("${publicAsset('assets/backgrounds/garden_segment_a.png')}")`,
  } as CSSProperties

  return (
    <section className="garden-hero" style={heroVars}>
      <div className="garden-hero__illustration" aria-hidden="true">
        <img
          src={publicAsset('assets/decorations/cat_dog_meet_transparent.png')}
          alt=""
        />
      </div>

      <div className="garden-hero__content">
        <p className="garden-hero__eyebrow">Memorial Garden</p>
        <h1>纪念小屋花园</h1>
        <p className="garden-hero__intro">
          沿着花园小路，轻轻路过每一个被爱记住的名字。
        </p>

        <label className="garden-hero__search">
          <span>搜索纪念小屋</span>
          <input
            type="search"
            value={keyword}
            placeholder="输入名字、回忆或猫狗"
            enterKeyHint="search"
            onChange={(event) => onKeywordChange(event.target.value)}
          />
        </label>

        <div className="garden-hero__actions">
          <button
            className="garden-hero__action garden-hero__action--my"
            aria-label="我的纪念小屋"
          >
            <span>我的纪念小屋</span>
          </button>
          <button
            className="garden-hero__action garden-hero__action--create"
            aria-label="新建纪念小屋"
          >
            <span>新建纪念小屋</span>
          </button>
        </div>

        <p className="garden-hero__count">
          花园里现在有 <strong>{totalCount}</strong> 间纪念小屋
        </p>
      </div>
    </section>
  )
}
