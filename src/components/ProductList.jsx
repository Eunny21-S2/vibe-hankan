import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/ProductList.css'

// 상품 card grid 섹션. 제목(title)과 상품 목록(products)만 바꿔서 베스트, 신상품, 상품 목록 화면에 함께 쓴다.
// countLabel 을 넣으면(상품 목록 화면) 제목 대신 '수납 6개'처럼 결과 개수를 보여 준다.
// totalCount 는 개수로 보여 줄 숫자. 상품을 페이지로 나눴을 때 조건에 맞는 전체 개수를 넣는다.
// pagination 을 넣으면 card grid 아래에 보여 준다.
// sortSelect 를 넣으면 개수와 같은 줄 오른쪽(card grid 오른쪽 위)에 보여 준다.
// emptyText 는 보여 줄 상품이 없을 때의 문구, onReset 을 넣으면 그 아래에 '조건 지우기' 버튼을 보여 준다.
// moreTo 에 주소를 넣으면 제목 오른쪽에 '더 보기 >' 링크를 보여 준다.
// tinted 를 넣으면 섹션 배경을 연한 보조 색으로 칠한다. (메인 화면에서 앞뒤 섹션과 구분)
// likedIds 는 찜한 상품 id 목록, onToggleLike 는 하트를 눌렀을 때 실행된다.
function ProductList({
  id,
  title,
  countLabel,
  sortSelect,
  products,
  totalCount = products.length,
  pagination,
  emptyText = '준비 중인 상품이에요',
  onReset,
  moreTo,
  tinted = false,
  likedIds,
  onToggleLike,
}) {
  const titleId = `${id}-title`
  // 제목이 있으면 메인 화면의 섹션, 개수가 있으면 상품 목록 화면
  const className = `product-list${countLabel ? '' : ' is-section'}${tinted ? ' is-tinted' : ''}`
  // 상세 창에 보여 줄 상품 (null 이면 창이 닫힌 상태)
  const [selected, setSelected] = useState(null)
  // 눌렀던 card 의 버튼 (창이 닫히면 여기로 초점을 되돌린다)
  const triggerRef = useRef(null)

  const openModal = (item, trigger) => {
    triggerRef.current = trigger
    setSelected(item)
  }

  const handleClose = () => {
    setSelected(null)
    triggerRef.current?.focus({ preventScroll: true })
  }

  return (
    <section id={id} className={className} aria-labelledby={titleId}>
      <div className="product-list-inner">
        {countLabel ? (
          <div className="product-list-bar">
            <h2 id={titleId} className="product-list-count">
              {countLabel} <strong>{totalCount}개</strong>
            </h2>
            {sortSelect}
          </div>
        ) : (
          <div className="product-list-heading">
            <h2 id={titleId} className="product-list-title">
              {title}
            </h2>
            {moreTo && (
              <Link to={moreTo} className="product-list-more" aria-label={`${title} 더 보기`}>
                더 보기 &gt;
              </Link>
            )}
          </div>
        )}

        {products.length === 0 && (
          <div className="product-list-empty">
            <p>{emptyText}</p>
            {onReset && (
              <button type="button" onClick={onReset}>
                조건 지우기
              </button>
            )}
          </div>
        )}

        <ul className="product-grid">
          {products.map((item) => (
            <li key={item.id}>
              <ProductCard
                product={item}
                liked={likedIds.includes(item.id)}
                onToggleLike={() => onToggleLike(item.id)}
                onSelect={(trigger) => openModal(item, trigger)}
              />
            </li>
          ))}
        </ul>

        {pagination}
      </div>

      {selected && <ProductModal product={selected} onClose={handleClose} />}
    </section>
  )
}

export default ProductList
