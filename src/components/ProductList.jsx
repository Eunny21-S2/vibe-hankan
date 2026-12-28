import { useRef, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/ProductList.css'

// 상품 card grid 섹션. 제목(title)과 상품 목록(products)만 바꿔서 베스트, 신상품에 함께 쓴다.
// likedIds 는 찜한 상품 id 목록, onToggleLike 는 하트를 눌렀을 때 실행된다.
function ProductList({ id, title, products, likedIds, onToggleLike }) {
  const titleId = `${id}-title`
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
    <section id={id} className="product-list" aria-labelledby={titleId}>
      <div className="product-list-inner">
        <h2 id={titleId} className="product-list-title">
          {title}
        </h2>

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
      </div>

      {selected && <ProductModal product={selected} onClose={handleClose} />}
    </section>
  )
}

export default ProductList
