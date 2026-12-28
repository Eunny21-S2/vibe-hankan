import { useState } from 'react'
import { topBannerText } from '../data/topBanner.js'
import '../styles/TopBanner.css'

// GNB 위 띠배너: App.jsx 에 있어서 모든 화면 맨 위에 나온다.
// X 버튼을 누르면 사라지고 GNB 가 위로 붙는다.
// 닫은 것은 session storage 에 기억해서 새로고침해도 다시 나오지 않는다. (탭을 닫으면 지워진다)
const CLOSED_KEY = 'hankan-top-banner-closed'

function TopBanner() {
  // 처음 상태: 보임 (이 탭에서 닫은 적이 있으면 숨김)
  const [visible, setVisible] = useState(() => sessionStorage.getItem(CLOSED_KEY) !== 'true')

  const close = () => {
    sessionStorage.setItem(CLOSED_KEY, 'true')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside className="top-banner" aria-label="띠배너">
      <p>{topBannerText}</p>
      <button
        type="button"
        className="top-banner-close"
        aria-label="띠배너 닫기"
        onClick={close}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </aside>
  )
}

export default TopBanner
