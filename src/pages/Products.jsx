import { useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import CategoryTabs from '../components/CategoryTabs.jsx'
import PriceFilter from '../components/PriceFilter.jsx'
import ProductList from '../components/ProductList.jsx'
import ProductSearch from '../components/ProductSearch.jsx'
import SortSelect from '../components/SortSelect.jsx'
import { getProductsPath, productTabs } from '../data/menu.js'
import { priceRanges } from '../data/priceRanges.js'
import { products } from '../data/products.js'
import { getSalePrice, sortOptions } from '../data/sortOptions.js'
import '../styles/Products.css'

// tab 마다 어떤 상품을 보여 줄지. 여기에 없는 tab(수납, 주방, 욕실, 문구)은 카테고리 이름이 같은 상품을 보여 준다.
const filters = {
  all: () => true,
  best: (item) => item.isBest,
  new: (item) => item.isNew,
}

// 띄어쓰기와 영문 대소문자는 구분하지 않고 찾는다 ('유리 컵'으로 '유리컵 2개'를 찾을 수 있게)
const simplify = (text) => text.replace(/\s/g, '').toLowerCase()

// 상품 목록 화면: 제목 → 카테고리 tab → 검색창과 가격대 → 결과 개수와 정렬 → card grid
// 고른 tab, 정렬, 가격대는 주소(예: /products?tab=kitchen&sort=low&price=2000)에 남아서 새로고침해도 유지된다.
function Products({ likedIds, onToggleLike }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  // 검색어는 주소가 아니라 여기에 둔다. 주소에 두면 늦게 바뀌어서 한글이 깨져 입력될 수 있다.
  const [keyword, setKeyword] = useState('')
  const { key, state } = useLocation()

  // GNB 메뉴로 왔으면 적어 둔 검색어를 지워서 그 메뉴의 상품이 모두 보이게 한다.
  // key 는 메뉴를 누를 때마다 바뀐다. 마지막으로 본 key 와 다를 때 한 번만 지운다.
  const [lastKey, setLastKey] = useState(key)
  if (key !== lastKey) {
    setLastKey(key)
    if (state?.resetKeyword) setKeyword('')
  }

  // 주소에 tab 이 없거나 모르는 값이면 '전체'
  const tab = productTabs.find((item) => item.id === searchParams.get('tab')) ?? productTabs[0]
  const filter = filters[tab.id] ?? ((item) => item.category === tab.label)
  // 주소에 정렬이 없거나 모르는 값이면 '기본순'
  const sort = sortOptions.find((item) => item.id === searchParams.get('sort')) ?? sortOptions[0]
  // 주소에 가격대가 없거나 모르는 값이면 '전체'
  const priceRange = priceRanges.find((item) => item.id === searchParams.get('price')) ?? priceRanges[0]

  // 고른 tab 안에서 가격대가 맞고 이름에 검색어가 들어간 상품만 남긴 뒤 정렬한다 (filter 가 새 목록을 만들어서 원래 데이터 순서는 바뀌지 않는다)
  const visibleProducts = products
    .filter(filter)
    .filter((item) => !priceRange.price || getSalePrice(item) === priceRange.price)
    .filter((item) => simplify(item.name).includes(simplify(keyword)))
  if (sort.compare) visibleProducts.sort(sort.compare)

  // 결과 개수 앞의 이름: '주방', 가격대를 고르고 검색하면 '주방 · 3,000원 · 컵'
  const hasKeyword = simplify(keyword) !== ''
  const hasPrice = priceRange.id !== 'all'
  const countLabel = [tab.label, hasPrice && priceRange.label, hasKeyword && keyword.trim()].filter(Boolean).join(' · ')

  // replace: 정렬이나 가격대를 여러 번 바꿔도 뒤로 가기 한 번이면 이전 화면으로 간다
  const changeSort = (sortId) =>
    navigate(getProductsPath(tab.id, { sortId, priceId: priceRange.id }), { replace: true })
  const changePrice = (priceId) =>
    navigate(getProductsPath(tab.id, { sortId: sort.id, priceId }), { replace: true })

  // 조건 지우기: tab, 검색어, 가격대를 처음으로 되돌린다. 정렬은 고른 상품을 줄이지 않으므로 그대로 둔다.
  const resetFilters = () => {
    setKeyword('')
    navigate(getProductsPath('all', { sortId: sort.id }))
  }

  // 상품이 없을 때의 문구 (undefined 이면 '준비 중인 상품입니다')
  let emptyText
  if (hasPrice) emptyText = '조건에 맞는 상품이 없습니다'
  else if (hasKeyword) emptyText = '검색 결과가 없습니다.'

  return (
    <main className="products">
      <h1 className="products-title">전체 상품</h1>
      <CategoryTabs currentId={tab.id} sortId={sort.id} priceId={priceRange.id} />
      <div className="products-filter">
        <ProductSearch value={keyword} onChange={setKeyword} />
        <PriceFilter value={priceRange.id} onChange={changePrice} />
      </div>
      {/* key: tab 이 바뀌면 열려 있던 상세 창을 닫는다 */}
      <ProductList
        key={tab.id}
        id="products"
        countLabel={countLabel}
        sortSelect={<SortSelect value={sort.id} onChange={changeSort} />}
        products={visibleProducts}
        emptyText={emptyText}
        onReset={hasPrice ? resetFilters : undefined}
        likedIds={likedIds}
        onToggleLike={onToggleLike}
      />
    </main>
  )
}

export default Products
