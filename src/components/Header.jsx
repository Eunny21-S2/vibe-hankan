import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import MobileMenu from './MobileMenu.jsx'
import UtilMenu from './UtilMenu.jsx'
import { categoryMenu, getCurrentCategoryMenu, getProductsPath } from '../data/menu.js'
import '../styles/Header.css'

// 로고는 메인으로, 카테고리 메뉴는 상품 목록 화면의 tab 으로 이동한다.
// resetKeyword: 상품 목록 화면에 적어 둔 검색어를 지우라는 표시 (Products.jsx 가 읽는다)
// 검색 아이콘은 상품 목록 화면의 검색창으로 간다.
// 찜 아이콘은 마이페이지로, 장바구니 아이콘은 장바구니 화면으로 이동한다.
// 지금 보고 있는 화면의 메뉴는 aria-current 를 붙여 주 색으로 보여 준다.
// likeCount 는 찜한 상품 개수, cartCount 는 장바구니에 담은 전체 수량
function Header({ likeCount, cartCount }) {
  const [scrolled, setScrolled] = useState(false)
  // 장바구니 숫자가 바뀌면 그때부터 bounce 를 켠다 (사이트를 처음 열 때는 움직이지 않게)
  const [lastCartCount, setLastCartCount] = useState(cartCount)
  const [bounce, setBounce] = useState(false)
  if (cartCount !== lastCartCount) {
    setLastCartCount(cartCount)
    setBounce(true)
  }
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const { pathname, search } = useLocation()
  const currentMenu = getCurrentCategoryMenu({ pathname, search })
  // 이미 상품 목록 화면이면 고른 tab 과 정렬을 그대로 두고 검색창으로만 간다
  const searchPath = pathname === '/products' ? pathname + search : '/products'

  // 띠배너가 지나가고 헤더가 화면 위에 붙으면(Header.css 의 top 위치) 그림자를 보여 준다.
  useEffect(() => {
    const onScroll = () => {
      const header = headerRef.current
      const stickyTop = parseFloat(getComputedStyle(header).top)
      setScrolled(window.scrollY > 0 && header.getBoundingClientRect().top <= stickyTop + 0.5)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 휴대폰을 가로로 돌리는 등 화면이 넓어지면 서랍 메뉴를 닫는다.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const closeMenu = () => menuRef.current?.close()
    wide.addEventListener('change', closeMenu)
    return () => wide.removeEventListener('change', closeMenu)
  }, [])

  return (
    <>
      <header ref={headerRef} className={scrolled ? 'header is-scrolled' : 'header'}>
        {/* 위 작은 줄: 유틸 메뉴 (오른쪽 끝) */}
        <div className="header-util">
          <nav className="header-inner" aria-label="유틸 메뉴">
            <UtilMenu />
          </nav>
        </div>

        {/* 메인 줄: 로고 / 카테고리 / 아이콘 */}
        <div className="header-main header-inner">
          <Link to="/" className="header-logo" aria-label="한칸살림 메인으로">
            한칸<span>살림</span>
          </Link>

          <nav className="header-category" aria-label="카테고리 메뉴">
            <ul>
              {categoryMenu.map((menu) => (
                <li key={menu.label}>
                  <Link
                    to={getProductsPath(menu.id, { priceId: menu.priceId })}
                    state={{ resetKeyword: true }}
                    aria-current={menu === currentMenu ? 'page' : undefined}
                  >
                    {menu.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-icons">
            {/* focusSearch: 화면이 열리면 검색창에 바로 입력할 수 있게 하라는 표시 (ProductSearch.jsx 가 읽는다) */}
            <Link to={searchPath} state={{ focusSearch: true }} className="header-icon" aria-label="검색">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
            </Link>

            <Link to="/mypage" className="header-icon" aria-label={`찜 ${likeCount}개`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              <span className="header-count" aria-hidden="true">{likeCount}</span>
            </Link>

            <Link to="/cart" className="header-icon" aria-label={`장바구니 ${cartCount}개`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
                <circle cx="9" cy="19.5" r="1.5" />
                <circle cx="17" cy="19.5" r="1.5" />
              </svg>
              {/* key: 숫자가 바뀔 때마다 새로 그려서 움직임이 한 번씩 나오게 한다 */}
              <span key={cartCount} className={`header-count${bounce ? ' is-bounce' : ''}`} aria-hidden="true">
                {cartCount}
              </span>
            </Link>

            {/* 휴대폰에서만 보이는 햄버거 버튼 */}
            <button
              type="button"
              className="header-icon header-menu-button"
              aria-label="메뉴 열기"
              aria-haspopup="dialog"
              onClick={() => menuRef.current?.showModal()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu dialogRef={menuRef} />
    </>
  )
}

export default Header
