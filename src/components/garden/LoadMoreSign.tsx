import './LoadMoreSign.css'

type LoadMoreSignProps = {
  hasMore: boolean
  loadedCount: number
  totalCount: number
  onLoadMore: () => void
}

export function LoadMoreSign({
  hasMore,
  loadedCount,
  totalCount,
  onLoadMore,
}: LoadMoreSignProps) {
  return (
    <section className="load-more-sign">
      <p>
        已路过 {loadedCount} / {totalCount} 间小屋
      </p>
      <button
        className={`load-more-sign__button ${
          hasMore ? 'load-more-sign__button--ready' : 'load-more-sign__button--done'
        }`}
        type="button"
        disabled={!hasMore}
        onClick={onLoadMore}
        aria-label={hasMore ? '继续往花园深处走' : '已经走到今天的花园尽头'}
      >
        <span>{hasMore ? '继续往花园深处走' : '已经走到今天的花园尽头'}</span>
      </button>
    </section>
  )
}
