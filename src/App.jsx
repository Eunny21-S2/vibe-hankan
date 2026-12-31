import { useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderDone from './pages/OrderDone.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import MyPage from './pages/MyPage.jsx'
import Admin from './pages/Admin.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import TopBanner from './components/TopBanner.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import { useCart } from './lib/useCart.js'
import { useProducts } from './lib/useProducts.js'

// 찜 목록을 브라우저(local storage)에 기억할 때 쓰는 이름
const LIKES_KEY = 'hankan-likes'

// 상품 상세 창을 열 때 주소에 붙는 이름 (예: /products?item=mug)
const ITEM_PARAM = 'item'

// 기억해 둔 찜 목록을 꺼낸다. 없거나 값이 깨졌으면 빈 목록
const loadLikedIds = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(LIKES_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function App() {
  // 상품은 여기서 한 번만 불러와서 모든 화면이 같이 쓴다
  const { products, status, retry } = useProducts()
  // 장바구니. 헤더 숫자, 상세 창, 장바구니 화면이 같이 쓴다
  const { cartItems, cartCount, addToCart, changeQuantity, removeFromCart } = useCart({ products, status })
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  // 찜한 상품의 id 목록. 헤더 숫자와 모든 상품 card 가 이 목록을 같이 쓴다. (처음에는 비어 있음)
  const [likedIds, setLikedIds] = useState(loadLikedIds)

  // 찜이 바뀔 때마다 기억해서 새로고침하거나 화면을 옮겨도 남게 한다
  useEffect(() => {
    localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds))
  }, [likedIds])

  // 헤더 숫자: 상품을 불러온 뒤에는 지금 있는 상품만 센다
  const likeCount =
    status === 'ready' ? products.filter((item) => likedIds.includes(item.id)).length : likedIds.length

  // 이미 찜한 상품이면 빼고, 아니면 넣는다
  const toggleLike = (id) =>
    setLikedIds((ids) => (ids.includes(id) ? ids.filter((likedId) => likedId !== id) : [...ids, id]))

  // 상세 창에 보여 줄 상품은 주소의 item 으로 정한다. 그래서 주소로 바로 열거나 새로고침해도 그 상품이 나온다.
  const selectedId = new URLSearchParams(search).get(ITEM_PARAM)
  const selected = products.find((item) => item.id === selectedId)
  // 눌렀던 card 의 버튼 (창이 닫히면 여기로 초점을 되돌린다)
  const triggerRef = useRef(null)

  // 고른 tab, 가격대 등은 그대로 두고 주소의 item 만 바꾼다.
  // replace: 창을 여러 번 열고 닫아도 뒤로 가기 한 번이면 이전 화면으로 간다
  const changeItem = (id) => {
    const params = new URLSearchParams(search)
    if (id) params.set(ITEM_PARAM, id)
    else params.delete(ITEM_PARAM)
    navigate({ pathname, search: params.toString() }, { replace: true })
  }

  const openProduct = (id, trigger) => {
    triggerRef.current = trigger
    changeItem(id)
  }

  const closeProduct = () => {
    changeItem(null)
    triggerRef.current?.focus({ preventScroll: true })
    triggerRef.current = null
  }

  // 메인과 상품 목록 화면이 똑같이 받는 것
  const productProps = {
    products,
    status,
    onRetry: retry,
    likedIds,
    onToggleLike: toggleLike,
    onSelect: openProduct,
  }

  return (
    <>
      <ScrollToTop />
      {/* 모든 화면 맨 위(GNB 위)에 나온다 */}
      <TopBanner />
      <Header likeCount={likeCount} cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home {...productProps} />} />
        <Route path="/products" element={<Products {...productProps} />} />
        <Route
          path="/cart"
          element={
            <Cart
              items={cartItems}
              status={status}
              onRetry={retry}
              onChangeQuantity={changeQuantity}
              onRemove={removeFromCart}
              onSelect={openProduct}
            />
          }
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orderdone" element={<OrderDone />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/admin" element={<Admin />} />
        {/* 위에 없는 주소 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* 모든 화면 맨 아래에 나온다 */}
      <Footer />
      {selected && <ProductModal product={selected} onAddToCart={addToCart} onClose={closeProduct} />}
    </>
  )
}

export default App
