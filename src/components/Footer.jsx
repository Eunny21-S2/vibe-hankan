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
            <h2 className="footer-title">고객센터</h2>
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

        {/* 관리자 화면이 아직 없어서 눌러도 이동하지 않는다. 화면을 만들 때 Link 로 바꾼다. */}
        <div className="footer-bottom">
          <button type="button" className="footer-admin">
            관리자
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
