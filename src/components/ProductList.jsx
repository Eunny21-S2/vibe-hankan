import ProductCard from './ProductCard.jsx'
import '../styles/ProductList.css'

// 상품 card grid 섹션. 제목(title)과 상품 목록(products)만 바꿔서 베스트, 신상품에 함께 쓴다.
function ProductList({ id, title, products }) {
  const titleId = `${id}-title`

  return (
    <section id={id} className="product-list" aria-labelledby={titleId}>
      <div className="product-list-inner">
        <h2 id={titleId} className="product-list-title">
          {title}
        </h2>

        <ul className="product-grid">
          {products.map((item) => (
            <li key={item.id}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProductList
