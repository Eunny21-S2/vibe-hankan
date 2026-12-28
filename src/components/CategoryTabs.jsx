import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { getProductsPath, productTabs } from '../data/menu.js'
import '../styles/CategoryTabs.css'

// 상품 목록 화면의 카테고리 tab. currentId 는 지금 고른 tab 의 id
// sortId, priceId 는 지금 고른 정렬과 가격대. tab 을 바꿔도 유지되게 주소에 같이 넣는다.
function CategoryTabs({ currentId, sortId, priceId }) {
  const listRef = useRef(null)

  // 휴대폰에서 고른 tab 이 화면 밖에 있으면 가운데로 오게 옆으로 민다
  useEffect(() => {
    const list = listRef.current
    const current = list.querySelector('[aria-current]')
    list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2
  }, [currentId])

  return (
    <nav className="category-tabs" aria-label="상품 카테고리">
      <ul ref={listRef}>
        {productTabs.map((tab) => (
          <li key={tab.id}>
            <Link to={getProductsPath(tab.id, { sortId, priceId })} aria-current={tab.id === currentId ? 'page' : undefined}>
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default CategoryTabs
