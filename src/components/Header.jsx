import { useEffect, useRef, useState } from 'react'
import MobileMenu from './MobileMenu.jsx'
import { utilMenu, categoryMenu } from '../data/menu.js'
import { NEW_PRODUCT_ID, PRODUCT_LIST_ID } from '../data/sections.js'
import '../styles/Header.css'

// 메인 화면에 섹션이 있는 메뉴: 누르면 그 섹션으로 부드럽게 이동한다.
const sectionIds = {
  베스트: PRODUCT_LIST_ID,
  신상품: NEW_PRODUCT_ID,
}

const goToSection = (label) => {
  document
    .getElementById(sectionIds[label])
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// 나머지 메뉴와 아이콘은 화면이 아직 없어서 눌러도 이동하지 않는다.
// likeCount 는 찜한 상품 개수
function Header({ likeCount }) {
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)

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
            <ul>
              {utilMenu.map((label) => (
                <li key={label}>
                  <button type="button">{label}</button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* 메인 줄: 로고 / 카테고리 / 아이콘 */}
        <div className="header-main header-inner">
          <button type="button" className="header-logo">
            한칸<span>살림</span>
          </button>

          <nav className="header-category" aria-label="카테고리 메뉴">
            <ul>
              {categoryMenu.map((label) => (
                <li key={label}>
                  <button type="button" onClick={() => goToSection(label)}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-icons">
            <button type="button" className="header-icon" aria-label="검색">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
            </button>

            <button type="button" className="header-icon" aria-label={`찜 ${likeCount}개`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              <span className="header-count" aria-hidden="true">{likeCount}</span>
            </button>

            <button type="button" className="header-icon" aria-label="장바구니 0개">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
                <circle cx="9" cy="19.5" r="1.5" />
                <circle cx="17" cy="19.5" r="1.5" />
              </svg>
              <span className="header-count" aria-hidden="true">0</span>
            </button>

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

      <MobileMenu dialogRef={menuRef} onSelect={goToSection} />
    </>
  )
}

export default Header
