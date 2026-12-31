import Hero from '../components/Hero.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { getProductsPath } from '../data/menu.js'
import { MAX_SECTION_PRODUCTS, NEW_PRODUCT_ID, PRODUCT_LIST_ID } from '../data/sections.js'

// 앞에서부터 4개까지만 보여 주고, 더 있으면 상품 목록 화면의 그 tab 으로 가는 '더 보기' 주소를 함께 넘긴다
const getSectionProps = (items, tabId) => ({
  products: items.slice(0, MAX_SECTION_PRODUCTS),
  moreTo: items.length > MAX_SECTION_PRODUCTS ? getProductsPath(tabId) : undefined,
})

// products 는 불러온 상품 전체. listProps 는 상품 card 섹션에 그대로 넘겨주는 것 (불러오기 상태, 찜, 상세 창 열기)
function Home({ products, ...listProps }) {
  const bestProducts = products.filter((item) => item.isBest)
  const newProducts = products.filter((item) => item.isNew)

  // 섹션 배경은 배경 색과 보조 색이 번갈아 나온다: 카테고리 → 베스트(보조) → 신상품 → 이용 안내(보조)
  return (
    <>
      <Hero />
      <CategoryShortcut />
      <ProductList id={PRODUCT_LIST_ID} title="베스트" tinted {...getSectionProps(bestProducts, 'best')} {...listProps} />
      <ProductList id={NEW_PRODUCT_ID} title="신상품" {...getSectionProps(newProducts, 'new')} {...listProps} />
      <Guide />
    </>
  )
}

export default Home
