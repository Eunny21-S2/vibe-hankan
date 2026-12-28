import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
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
import { products } from './data/products.js'

// 찜 목록을 브라우저(local storage)에 기억할 때 쓰는 이름
const LIKES_KEY = 'hankan-likes'

// 기억해 둔 찜 목록을 꺼낸다. 없거나 값이 깨졌으면 빈 목록, 지금 없는 상품은 뺀다.
const loadLikedIds = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(LIKES_KEY)) ?? []
    return products.map((item) => item.id).filter((id) => saved.includes(id))
  } catch {
    return []
  }
}

function App() {
  // 찜한 상품의 id 목록. 헤더 숫자와 모든 상품 card 가 이 목록을 같이 쓴다. (처음에는 비어 있음)
  const [likedIds, setLikedIds] = useState(loadLikedIds)

  // 찜이 바뀔 때마다 기억해서 새로고침하거나 화면을 옮겨도 남게 한다
  useEffect(() => {
    localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds))
  }, [likedIds])

  // 이미 찜한 상품이면 빼고, 아니면 넣는다
  const toggleLike = (id) =>
    setLikedIds((ids) => (ids.includes(id) ? ids.filter((likedId) => likedId !== id) : [...ids, id]))

  return (
    <>
      <ScrollToTop />
      {/* 모든 화면 맨 위(GNB 위)에 나온다 */}
      <TopBanner />
      <Header likeCount={likedIds.length} />
      <Routes>
        <Route path="/" element={<Home likedIds={likedIds} onToggleLike={toggleLike} />} />
        <Route
          path="/products"
          element={<Products likedIds={likedIds} onToggleLike={toggleLike} />}
        />
        <Route path="/cart" element={<Cart />} />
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
    </>
  )
}

export default App
