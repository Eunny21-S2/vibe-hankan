import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products } from '../data/products.js'
import { NEW_PRODUCT_ID, PRODUCT_LIST_ID } from '../data/sections.js'

const bestProducts = products.filter((item) => !item.isNew)
const newProducts = products.filter((item) => item.isNew)

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <CategoryShortcut />
      {/* hero 의 '상품 보러 가기' 버튼이 베스트 섹션으로 이동한다 */}
      <ProductList id={PRODUCT_LIST_ID} title="베스트" products={bestProducts} />
      <Guide />
      <ProductList id={NEW_PRODUCT_ID} title="신상품" products={newProducts} />
    </>
  )
}

export default Home
