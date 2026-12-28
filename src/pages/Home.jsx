import Hero from '../components/Hero.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products } from '../data/products.js'
import { NEW_PRODUCT_ID, PRODUCT_LIST_ID } from '../data/sections.js'

const bestProducts = products.filter((item) => item.isBest)
const newProducts = products.filter((item) => item.isNew)

function Home({ likedIds, onToggleLike }) {
  // 섹션 배경은 배경 색과 보조 색이 번갈아 나온다: 카테고리 → 베스트(보조) → 신상품 → 이용 안내(보조)
  return (
    <>
      <Hero />
      <CategoryShortcut />
      <ProductList id={PRODUCT_LIST_ID} title="베스트" tinted products={bestProducts} likedIds={likedIds} onToggleLike={onToggleLike} />
      <ProductList id={NEW_PRODUCT_ID} title="신상품" products={newProducts} likedIds={likedIds} onToggleLike={onToggleLike} />
      <Guide />
    </>
  )
}

export default Home
