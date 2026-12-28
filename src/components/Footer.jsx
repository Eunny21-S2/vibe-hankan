import { Link } from 'react-router-dom'
import { CUSTOMER_CENTER_ID } from '../data/menu.js'
import { shop } from '../data/shop.js'
import '../styles/Footer.css'

// 3단: 상호·저작권 / 고객센터 / 이용 안내 + 맨 아래 오른쪽 '관리자'
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div>
            <h2 className="footer-title">{shop.name}</h2>
            <p>{shop.copyright}</p>
          </div>

          <div>
            {/* 유틸 메뉴의 고객센터를 누르면 여기로 온다. tabIndex: 초점을 받을 수 있게 */}
            <h2 id={CUSTOMER_CENTER_ID} className="footer-title" tabIndex={-1}>
              고객센터
            </h2>
            <p>{shop.phone}</p>
            <p>{shop.hours}</p>
            <p>{shop.email}</p>
          </div>

          <div>
            <h2 className="footer-title">이용 안내</h2>
            {shop.guides.map((guide) => (
              <p key={guide}>{guide}</p>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <Link to="/admin" className="footer-admin">
            관리자
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
