import { Link, useLocation } from 'react-router-dom'
import UtilMenu from './UtilMenu.jsx'
import { categoryMenu, getCurrentCategoryMenu, getProductsPath } from '../data/menu.js'
import '../styles/MobileMenu.css'

// 휴대폰용 서랍(drawer) 메뉴: 위에 카테고리, 아래에 유틸 메뉴.
// 서랍 안, 바깥 어두운 곳, X 중 어디를 눌러도 닫힌다. (Esc 키로도 닫힌다)
function MobileMenu({ dialogRef }) {
  const currentMenu = getCurrentCategoryMenu(useLocation())
  const close = () => dialogRef.current?.close()

  return (
    <dialog ref={dialogRef} className="mobile-menu" aria-label="전체 메뉴" onClick={close}>
      <button type="button" className="mobile-menu-close" aria-label="메뉴 닫기">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>

      <nav aria-label="카테고리 메뉴">
        <ul className="mobile-menu-category">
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

      <nav aria-label="유틸 메뉴">
        <UtilMenu className="mobile-menu-util" onLeave={close} />
      </nav>
    </dialog>
  )
}

export default MobileMenu
