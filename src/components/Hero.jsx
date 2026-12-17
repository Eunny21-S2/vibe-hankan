import { PRODUCT_LIST_ID } from '../data/sections.js'
import '../styles/Hero.css'

// 배포 주소(base: /vibe-hankan/)에서도 보이도록 BASE_URL 을 붙인다.
const heroBg = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function Hero() {
  // 아래 상품 목록 위치로 부드럽게 이동 (목록이 아직 없으면 아무 일도 하지 않음)
  const goToProducts = () => {
    document
      .getElementById(PRODUCT_LIST_ID)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
      aria-labelledby="hero-title"
    >
      <div className="hero-inner">
        <h2 id="hero-title" className="hero-title">
          떨어진 살림,
          <br />
          <strong>한 칸씩</strong> 빠르게 채워요
        </h2>
        <p className="hero-desc">1,000~5,000원 생활잡화를 휴대폰으로 골라 담는 동네 생활잡화점</p>
        <button type="button" className="hero-button" onClick={goToProducts}>
          상품 보러 가기
        </button>
      </div>
    </section>
  )
}

export default Hero
