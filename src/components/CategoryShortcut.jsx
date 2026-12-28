import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import { getProductsPath, productTabs } from '../data/menu.js'
import '../styles/CategoryShortcut.css'

// 카테고리 아이콘: 외부 서비스 없이 간단한 SVG 로 직접 그림
const icons = {
  box: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="2" />
      <path d="M3 5h18v4H3z" />
      <line x1="10" y1="13" x2="14" y2="13" />
    </>
  ),
  cup: (
    <>
      <path d="M5 7h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
      <path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16" />
      <line x1="9" y1="3" x2="9" y2="5" />
      <line x1="12" y1="3" x2="12" y2="5" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  pencil: (
    <>
      <path d="M15 4l5 5L9 20H4v-5z" />
      <line x1="13" y1="6" x2="18" y2="11" />
    </>
  ),
}

// 카테고리 이름이 같은 tab 을 찾아 상품 목록 화면의 주소를 만든다
const getCategoryPath = (name) => getProductsPath(productTabs.find((menu) => menu.label === name).id)

// 누르면 상품 목록 화면에서 그 카테고리 tab 이 열린다.
function CategoryShortcut() {
  return (
    <section className="category-shortcut" aria-labelledby="category-shortcut-title">
      <div className="category-shortcut-inner">
        <h2 id="category-shortcut-title" className="category-shortcut-title">
          카테고리 바로가기
        </h2>

        <ul className="category-shortcut-list">
          {categories.map((item) => (
            <li key={item.name}>
              <Link to={getCategoryPath(item.name)} className="category-shortcut-item">
                <span
                  className="category-shortcut-icon"
                  style={{ backgroundColor: item.color }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {icons[item.icon]}
                  </svg>
                </span>
                <span className="category-shortcut-name">{item.name}</span>
                <span className="category-shortcut-desc">{item.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CategoryShortcut
