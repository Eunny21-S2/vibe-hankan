import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import '../styles/ProductSearch.css'

// 상품 목록 화면의 상품 검색창. value 는 지금 적힌 글자, onChange 에는 새로 적은 글자를 넘긴다.
// 글자가 있을 때만 오른쪽에 X 버튼이 나오고, 누르면 한 번에 지운 뒤 바로 다시 입력할 수 있다.
function ProductSearch({ value, onChange }) {
  const inputRef = useRef(null)
  const { key, state } = useLocation()
  const navigationType = useNavigationType()

  // GNB 의 검색 아이콘을 눌러서 왔으면 바로 입력할 수 있게 한다.
  // 새로고침이나 뒤로 가기(POP)로 왔을 때는 하지 않는다. key 는 아이콘을 누를 때마다 바뀐다.
  useEffect(() => {
    if (state?.focusSearch && navigationType !== 'POP') inputRef.current.focus()
  }, [key, state, navigationType])

  const clear = () => {
    onChange('')
    inputRef.current.focus()
  }

  return (
    <div className="product-search" role="search">
      <div className="product-search-box">
        <svg className="product-search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          aria-label="상품 검색"
          placeholder="상품명을 입력해 보세요"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button type="button" className="product-search-clear" aria-label="검색어 지우기" onClick={clear}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductSearch
