import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'
import { PRODUCT_LIST_ID } from '../data/sections.js'
import '../styles/ProductList.css'

// 상품 card grid. hero 의 '상품 보러 가기' 버튼이 이 섹션(id=product-list)으로 이동한다.
function ProductList() {
  return (
    <section id={PRODUCT_LIST_ID} className="product-list" aria-labelledby="product-list-title">
      <div className="product-list-inner">
        <h2 id="product-list-title" className="product-list-title">
          베스트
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
