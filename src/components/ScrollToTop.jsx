import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// 메뉴를 눌러 화면이나 tab 이 바뀌면 맨 위부터 보여 준다.
// 뒤로 가기(POP)일 때는 브라우저가 보던 위치로 돌려 놓게, 정렬만 바꿀 때(REPLACE)는 보던 자리에 있게 그대로 둔다. 화면에는 아무것도 그리지 않는다.
function ScrollToTop() {
  const { key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType === 'PUSH') window.scrollTo(0, 0)
  }, [key, navigationType])

  return null
}

export default ScrollToTop
