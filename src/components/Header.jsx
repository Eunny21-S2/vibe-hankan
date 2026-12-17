import { utilMenu, categoryMenu } from '../data/menu.js'
import '../styles/Header.css'

// 화면이 아직 없어서 메뉴와 아이콘은 모두 button 으로 만들어 눌러도 이동하지 않는다.
function Header() {
  return (
    <header className="header">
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
                <button type="button">{label}</button>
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

          <button type="button" className="header-icon" aria-label="찜 0개">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
            <span className="header-count" aria-hidden="true">0</span>
          </button>

          <button type="button" className="header-icon" aria-label="장바구니 0개">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
              <circle cx="9" cy="19.5" r="1.5" />
              <circle cx="17" cy="19.5" r="1.5" />
            </svg>
            <span className="header-count" aria-hidden="true">0</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
