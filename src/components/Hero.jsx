import { useEffect, useState } from 'react'
import { heroSlides, HERO_INTERVAL } from '../data/heroSlides.js'
import { PRODUCT_LIST_ID } from '../data/sections.js'
import '../styles/Hero.css'

function Hero() {
  // 지금 보이는 슬라이드 번호 (0부터)
  const [current, setCurrent] = useState(0)

  // 일정 시간마다 다음 장으로 넘긴다.
  // 움직임 줄이기를 켠 사용자에게는 자동으로 넘기지 않는다.
  // current 가 바뀌면 타이머를 새로 시작해서, 점을 누른 뒤에도 바로 넘어가지 않게 한다.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setCurrent((index) => (index + 1) % heroSlides.length)
    }, HERO_INTERVAL)
    return () => clearTimeout(timer)
  }, [current])

  // 아래 상품 목록 위치로 부드럽게 이동 (목록이 아직 없으면 아무 일도 하지 않음)
  const goToProducts = () => {
    document
      .getElementById(PRODUCT_LIST_ID)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* 배경 사진: 겹쳐 두고 지금 장만 보이게 한다 */}
      <div className="hero-slides" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide${index === current ? ' is-active' : ''}`}
            // 배포 주소(base: /vibe-hankan/)에서도 보이도록 BASE_URL 을 붙인다.
            style={{ backgroundImage: `url(${import.meta.env.BASE_URL}${slide.image})` }}
          />
        ))}
      </div>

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

      {/* 몇 번째 장인지 보여 주고, 눌러서 넘길 수 있는 점 */}
      <div className="hero-dots">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero-dot${index === current ? ' is-active' : ''}`}
            aria-label={`${index + 1}번째 배너 보기`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
