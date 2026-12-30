import { Link } from 'react-router-dom'
import '../styles/Pagination.css'

// 상품 목록 화면 아래의 페이지 번호: < 1 2 3 >
// page 는 지금 페이지, pageCount 는 전체 페이지 수, getPath 는 페이지 번호를 받아 그 페이지의 주소를 돌려준다.
// 한 페이지뿐이면 아무것도 보여 주지 않는다. 첫 페이지의 <, 마지막 페이지의 > 는 흐리게 보이고 눌리지 않는다.
function Pagination({ page, pageCount, getPath }) {
  if (pageCount <= 1) return null

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)

  return (
    <nav className="pagination" aria-label="페이지">
      <ul>
        <li>
          <ArrowLink to={page > 1 ? getPath(page - 1) : null} label="이전 페이지" path="M15 5l-7 7 7 7" />
        </li>
        {pages.map((number) => (
          <li key={number}>
            <Link
              to={getPath(number)}
              className="pagination-item"
              aria-label={`${number}페이지`}
              aria-current={number === page ? 'page' : undefined}
            >
              {number}
            </Link>
          </li>
        ))}
        <li>
          <ArrowLink to={page < pageCount ? getPath(page + 1) : null} label="다음 페이지" path="M9 5l7 7-7 7" />
        </li>
      </ul>
    </nav>
  )
}

// 화살표 하나. 갈 페이지가 없으면(to 가 null) 링크가 아닌 흐린 그림만 보여 준다.
function ArrowLink({ to, label, path }) {
  const icon = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  )

  if (!to) return <span className="pagination-item is-disabled">{icon}</span>
  return (
    <Link to={to} className="pagination-item" aria-label={label}>
      {icon}
    </Link>
  )
}

export default Pagination
