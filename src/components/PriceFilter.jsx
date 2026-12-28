import { priceRanges } from '../data/priceRanges.js'
import '../styles/PriceFilter.css'

// 상품 목록 화면의 가격대 버튼. value 는 지금 고른 가격대의 id, onChange 에는 새로 고른 id 를 넘긴다.
function PriceFilter({ value, onChange }) {
  return (
    <div className="price-filter" role="group" aria-label="가격대">
      {priceRanges.map((range) => (
        <button
          key={range.id}
          type="button"
          aria-pressed={range.id === value}
          onClick={() => onChange(range.id)}
        >
          {range.label}
        </button>
      ))}
    </div>
  )
}

export default PriceFilter
