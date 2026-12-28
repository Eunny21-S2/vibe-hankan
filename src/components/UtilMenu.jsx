import { NavLink } from 'react-router-dom'
import { CUSTOMER_CENTER_ID, utilMenu } from '../data/menu.js'

// 유틸 메뉴 목록: 헤더 위 작은 줄과 휴대폰 서랍이 함께 쓴다.
// 주소(path)가 있으면 그 화면으로 이동한다. 지금 그 화면이면 NavLink 가 aria-current="page" 를 붙여서 주 색으로 보인다.
// 고객센터는 화면을 옮기지 않고 지금 화면의 footer 고객센터로 내려간다.
// onLeave 는 고객센터로 내려가기 전에 할 일 (휴대폰 서랍 닫기)
function UtilMenu({ className, onLeave }) {
  const goToCustomerCenter = () => {
    onLeave?.()
    const target = document.getElementById(CUSTOMER_CENTER_ID)
    // 움직임 줄이기를 켠 사람에게는 바로 이동한다
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <ul className={className}>
      {utilMenu.map(({ label, path }) => (
        <li key={label}>
          {path ? (
            <NavLink to={path}>{label}</NavLink>
          ) : (
            <button type="button" onClick={goToCustomerCenter}>
              {label}
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

export default UtilMenu
