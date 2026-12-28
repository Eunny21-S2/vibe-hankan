import { Link } from 'react-router-dom'
import PageNotice from '../components/PageNotice.jsx'

// 없는 주소로 들어왔을 때 보여 주는 화면
function NotFound() {
  return (
    <PageNotice title="페이지를 찾을 수 없습니다">
      <Link to="/" className="page-notice-button">
        메인으로 가기
      </Link>
    </PageNotice>
  )
}

export default NotFound
