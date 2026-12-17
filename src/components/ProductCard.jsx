// 상품 카드 하나: src/data/products.js 의 상품 하나(product)를 받아 보여 준다.
function ProductCard({ product }) {
  const { name, category, price, image } = product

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
        <h3 className="product-card-name">{name}</h3>
        <p className="product-card-price">
          {price.toLocaleString('ko-KR')}
          <span>원</span>
        </p>
      </div>
    </article>
  )
}

export default ProductCard
