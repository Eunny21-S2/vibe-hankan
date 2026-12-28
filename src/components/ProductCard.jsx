const formatPrice = (value) => value.toLocaleString('ko-KR')

// 상품 카드 하나: src/data/products.js 의 상품 하나(product)를 받아 보여 준다.
// card 어디를 눌러도 onSelect 가 실행된다. 누른 버튼을 함께 넘겨서, 창이 닫힐 때 초점을 되돌린다. (이름 버튼의 누르는 영역을 card 전체로 넓혔다)
// 이미지 오른쪽 아래 하트는 찜 버튼: 누를 때마다 찜하기 / 찜 취소가 바뀌고, 상세 창은 열리지 않는다.
function ProductCard({ product, liked, onToggleLike, onSelect }) {
  const { name, category, price, salePrice, stock, isNew, isBest, image } = product

  return (
    <article className="product-card">
      <div className="product-card-media">
        <img
          className="product-card-image"
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={name}
          width="400"
          height="400"
          loading="lazy"
        />
        {/* 재고가 0이면 사진 위에 어두운 막과 "품절" 글씨 */}
        {stock === 0 && <p className="product-card-sold-out">품절</p>}
        {/* 신상품, 베스트 상품은 사진 왼쪽 위에 badge (상세 창과 같은 글자와 색) */}
        {(isNew || isBest) && (
          <div className="product-card-badges">
            {isNew && <span className="product-card-badge is-new">NEW</span>}
            {isBest && <span className="product-card-badge is-best">BEST</span>}
          </div>
        )}
        <button
          type="button"
          className="product-card-like"
          aria-label={`${name} 찜하기`}
          aria-pressed={liked}
          onClick={onToggleLike}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          </svg>
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-card-category">{category}</span>
        <h3 className="product-card-name">
          <button type="button" className="product-card-button" aria-haspopup="dialog" onClick={(event) => onSelect(event.currentTarget)}>
            {name}
          </button>
        </h3>
        {/* 할인가가 있으면 정가(취소선) + 할인가 + 할인률, 없으면 정가만 보여 준다 */}
        <p className="product-card-price">
          {salePrice && <del>{formatPrice(price)}원</del>}
          <strong>
            {formatPrice(salePrice ?? price)}
            <span>원</span>
          </strong>
          {salePrice && <em>{Math.round((1 - salePrice / price) * 100)}%</em>}
        </p>
      </div>
    </article>
  )
}

export default ProductCard
