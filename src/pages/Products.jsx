import { useSearchParams } from 'react-router-dom'
import CategoryTabs from '../components/CategoryTabs.jsx'
import ProductList from '../components/ProductList.jsx'
import { productTabs } from '../data/menu.js'
import { products } from '../data/products.js'
import '../styles/Products.css'

// tab 마다 어떤 상품을 보여 줄지. 여기에 없는 tab(수납, 주방, 욕실, 문구)은 카테고리 이름이 같은 상품을 보여 준다.
const filters = {
  all: () => true,
  best: (item) => item.isBest,
  new: (item) => item.isNew,
}

// 상품 목록 화면: 제목 → 카테고리 tab → 결과 개수 → card grid
// 고른 tab 은 주소(예: /products?tab=kitchen)에 남아서 새로고침해도 유지된다.
function Products({ likedIds, onToggleLike }) {
  const [searchParams] = useSearchParams()
  // 주소에 tab 이 없거나 모르는 값이면 '전체'
  const tab = productTabs.find((item) => item.id === searchParams.get('tab')) ?? productTabs[0]
  const filter = filters[tab.id] ?? ((item) => item.category === tab.label)

  return (
    <main className="products">
      <h1 className="products-title">전체 상품</h1>
      <CategoryTabs currentId={tab.id} />
      {/* key: tab 이 바뀌면 열려 있던 상세 창을 닫는다 */}
      <ProductList
        key={tab.id}
        id="products"
        countLabel={tab.label}
        products={products.filter(filter)}
        likedIds={likedIds}
        onToggleLike={onToggleLike}
      />
    </main>
  )
}

export default Products
