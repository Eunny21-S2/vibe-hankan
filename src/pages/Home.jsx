import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products } from '../data/products.js'
import { NEW_PRODUCT_ID, PRODUCT_LIST_ID } from '../data/sections.js'

const bestProducts = products.filter((item) => item.isBest)
const newProducts = products.filter((item) => item.isNew)

function Home({ likedIds, onToggleLike }) {
  return (
    <>
      <Header likeCount={likedIds.length} />
      <Hero />
      <CategoryShortcut />
      {/* hero 의 '상품 보러 가기' 버튼이 베스트 섹션으로 이동한다 */}
      <ProductList id={PRODUCT_LIST_ID} title="베스트" products={bestProducts} likedIds={likedIds} onToggleLike={onToggleLike} />
      <ProductList id={NEW_PRODUCT_ID} title="신상품" products={newProducts} likedIds={likedIds} onToggleLike={onToggleLike} />
      <Guide />
    </>
  )
}

export default Home
