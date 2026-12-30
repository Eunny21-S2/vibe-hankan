import { useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import CategoryTabs from '../components/CategoryTabs.jsx'
import Pagination from '../components/Pagination.jsx'
import PriceFilter from '../components/PriceFilter.jsx'
import ProductList from '../components/ProductList.jsx'
import ProductSearch from '../components/ProductSearch.jsx'
import SortSelect from '../components/SortSelect.jsx'
import { getProductsPath, productTabs } from '../data/menu.js'
import { priceRanges } from '../data/priceRanges.js'
import { products } from '../data/products.js'
import { DEFAULT_SORT_ID, getSalePrice, sortOptions } from '../data/sortOptions.js'
import '../styles/Products.css'

// tab 마다 어떤 상품을 보여 줄지. 여기에 없는 tab(수납, 주방, 욕실, 문구)은 카테고리 이름이 같은 상품을 보여 준다.
const filters = {
  all: () => true,
  best: (item) => item.isBest,
  new: (item) => item.isNew,
}

// 한 페이지에 보여 줄 상품 개수
const PAGE_SIZE = 8

// 띄어쓰기와 영문 대소문자는 구분하지 않고 찾는다 ('유리 컵'으로 '유리컵 2개'를 찾을 수 있게)
const simplify = (text) => text.replace(/\s/g, '').toLowerCase()

// 상품 목록 화면: 제목 → 카테고리 tab → 검색창과 가격대 → 결과 개수와 정렬 → card grid → 페이지 번호
// 고른 tab, 정렬, 가격대, 페이지는 주소(예: /products?sort=high&price=2000&page=2)에 남아서 새로고침해도 유지된다.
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
  // 주소에 정렬이 없거나 모르는 값이면 처음 상태(낮은 가격순)
  const sort =
    sortOptions.find((item) => item.id === searchParams.get('sort')) ??
    sortOptions.find((item) => item.id === DEFAULT_SORT_ID)
  // 주소에 가격대가 없거나 모르는 값이면 '전체'
  const priceRange = priceRanges.find((item) => item.id === searchParams.get('price')) ?? priceRanges[0]

  // 고른 tab 안에서 가격대가 맞고 이름에 검색어가 들어간 상품만 남긴 뒤 정렬한다 (filter 가 새 목록을 만들어서 원래 데이터 순서는 바뀌지 않는다)
  const visibleProducts = products
    .filter(filter)
    .filter((item) => !priceRange.price || getSalePrice(item) === priceRange.price)
    .filter((item) => simplify(item.name).includes(simplify(keyword)))
  visibleProducts.sort(sort.compare)

  // 주소의 페이지 번호. 없거나 숫자가 아니면 1페이지, 마지막 페이지보다 크면 마지막 페이지
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE))
  const page = Math.min(Math.max(1, parseInt(searchParams.get('page'), 10) || 1), pageCount)
  const pageProducts = visibleProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const getPagePath = (number) =>
    getProductsPath(tab.id, { sortId: sort.id, priceId: priceRange.id, page: number })

  // 결과 개수 앞의 이름: '주방', 가격대를 고르고 검색하면 '주방 · 3,000원 · 컵'
  const hasKeyword = simplify(keyword) !== ''
  const hasPrice = priceRange.id !== 'all'
  const countLabel = [tab.label, hasPrice && priceRange.label, hasKeyword && keyword.trim()].filter(Boolean).join(' · ')

  // 검색어를 바꾸면 1페이지부터 보여 준다
  const changeKeyword = (text) => {
    setKeyword(text)
    if (searchParams.has('page')) navigate(getPagePath(1), { replace: true })
  }

  // 정렬이나 가격대를 바꾸면 주소에서 페이지가 빠져서 1페이지부터 보인다.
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

  // 상품이 없을 때의 문구 (undefined 이면 '준비 중인 상품이에요')
  let emptyText
  if (hasPrice) emptyText = '조건에 맞는 상품이 없어요'
  else if (hasKeyword) emptyText = '검색 결과가 없어요'

  return (
    <main className="products">
      <h1 className="products-title">전체 상품</h1>
      <CategoryTabs currentId={tab.id} sortId={sort.id} priceId={priceRange.id} />
      <div className="products-filter">
        <ProductSearch value={keyword} onChange={changeKeyword} />
        <PriceFilter value={priceRange.id} onChange={changePrice} />
      </div>
      {/* key: tab 이나 페이지가 바뀌면 열려 있던 상세 창을 닫는다 */}
      <ProductList
        key={`${tab.id}-${page}`}
        id="products"
        countLabel={countLabel}
        sortSelect={<SortSelect value={sort.id} onChange={changeSort} />}
        products={pageProducts}
        totalCount={visibleProducts.length}
        pagination={<Pagination page={page} pageCount={pageCount} getPath={getPagePath} />}
        emptyText={emptyText}
        onReset={hasPrice ? resetFilters : undefined}
        likedIds={likedIds}
        onToggleLike={onToggleLike}
      />
    </main>
  )
}

export default Products
