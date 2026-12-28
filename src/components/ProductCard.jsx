// 상품 카드 하나: src/data/products.js 의 상품 하나(product)를 받아 보여 준다.
// card 어디를 눌러도 onSelect 가 실행된다. 누른 버튼을 함께 넘겨서, 창이 닫힐 때 초점을 되돌린다. (이름 버튼의 누르는 영역을 card 전체로 넓혔다)
function ProductCard({ product, onSelect }) {
  const { name, category, price, salePrice, image } = product

  return (
    <article className="product-card">
      <img
        className="product-card-image"
        src={`${import.meta.env.BASE_URL}${image}`}
        alt={name}
        width="400"
        height="400"
        loading="lazy"
      />
      <div className="product-card-body">
        <span className="product-card-category">{category}</span>
        <h3 className="product-card-name">
          <button type="button" className="product-card-button" aria-haspopup="dialog" onClick={(event) => onSelect(event.currentTarget)}>
            {name}
          </button>
        </h3>
        {/* 할인가가 있으면 할인가, 없으면 정가를 보여 준다 */}
        <p className="product-card-price">
          {(salePrice ?? price).toLocaleString('ko-KR')}
          <span>원</span>
        </p>
      </div>
    </article>
  )
}

export default ProductCard
