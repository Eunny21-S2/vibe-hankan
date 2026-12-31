import '../styles/QuantitySelect.css'

// 수량 고르기: [- 1 +]. value 는 지금 수량, max 는 고를 수 있는 가장 큰 수, 바뀌면 onChange 에 새 수량을 넘긴다.
// label 은 화면 읽기 프로그램이 읽는 이름. 한 화면에 여러 개 있으면 상품 이름을 넣어 구분한다.
// 1보다 작게, max 보다 크게는 고를 수 없다.
function QuantitySelect({ value, max, onChange, label = '수량' }) {
  return (
    <div className="quantity-select" role="group" aria-label={label}>
      <button type="button" aria-label={`${label} 줄이기`} disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12" />
        </svg>
      </button>
      <output>{value}</output>
      <button type="button" aria-label={`${label} 늘리기`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12M12 6v12" />
        </svg>
      </button>
    </div>
  )
}

export default QuantitySelect
