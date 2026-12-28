import { sortOptions } from '../data/sortOptions.js'
import '../styles/SortSelect.css'

// 상품 목록 화면의 정렬 선택 상자. value 는 지금 고른 기준의 id, onChange 에는 새로 고른 id 를 넘긴다.
function SortSelect({ value, onChange }) {
  return (
    <select
      className="sort-select"
      aria-label="상품 정렬"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {sortOptions.map((option) => (
        <option key={option.id} value={option.id}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default SortSelect
