import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides, HERO_INTERVAL } from '../data/heroSlides.js'
import { getProductsPath } from '../data/menu.js'
import '../styles/Hero.css'

// 손가락을 옆으로 이만큼(px) 넘게 밀어야 넘긴 것으로 본다
const SWIPE_DISTANCE = 40

function Hero() {
  // 지금 보이는 슬라이드 번호 (0부터)
  const [current, setCurrent] = useState(0)
  // 마우스를 올려서 멈춘 상태인지
  const [isPaused, setIsPaused] = useState(false)
  // 손가락이 처음 닿은 위치
  const touchStart = useRef(null)

  // 일정 시간마다 다음 장으로 넘긴다.
  // 마우스를 올렸거나, 움직임 줄이기를 켠 사용자에게는 자동으로 넘기지 않는다.
  // current 가 바뀌면 타이머를 새로 시작해서, 직접 넘긴 뒤에도 바로 넘어가지 않게 한다.
  useEffect(() => {
    if (isPaused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setCurrent((index) => (index + 1) % heroSlides.length)
    }, HERO_INTERVAL)
    return () => clearTimeout(timer)
  }, [current, isPaused])

  // 첫 장에서 이전은 마지막 장, 마지막 장에서 다음은 첫 장
  const goPrev = () => setCurrent((index) => (index - 1 + heroSlides.length) % heroSlides.length)
  const goNext = () => setCurrent((index) => (index + 1) % heroSlides.length)

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const moveX = touch.clientX - touchStart.current.x
    const moveY = touch.clientY - touchStart.current.y
    touchStart.current = null

    // 짧게 움직였거나 위아래 스크롤이면 넘기지 않는다
    if (Math.abs(moveX) < SWIPE_DISTANCE || Math.abs(moveX) < Math.abs(moveY)) return
    if (moveX < 0) goNext()
    else goPrev()
  }

  // 그 장에 정해 둔 섹션으로 부드럽게 이동 (섹션이 없으면 아무 일도 하지 않음)
  const goToSection = (sectionId) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      className="hero"
      aria-label="추천 배너"
      // 휴대폰 터치는 빼고 마우스일 때만 멈춘다
      onPointerEnter={(event) => event.pointerType === 'mouse' && setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null
      }}
    >
      {/* 배경 사진: 겹쳐 두고 지금 장만 보이게 한다. 어두운 막은 Hero.css 의 .hero-slides::after */}
      <div className="hero-slides" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide${index === current ? ' is-active' : ''}`}
            // 배포 주소(base: /vibe-hankan/)에서도 보이도록 BASE_URL 을 붙인다.
            style={{
              backgroundImage: `url(${import.meta.env.BASE_URL}${slide.image})`,
              backgroundPositionY: slide.imageY,
            }}
          />
        ))}
      </div>

      {/* 문구: 사진과 같이 겹쳐 두고 지금 장만 보이게 한다 */}
      <div className="hero-contents">
        {heroSlides.map((slide, index) => (
          <div key={slide.id} className={`hero-inner${index === current ? ' is-active' : ''}`}>
            <h2 className="hero-title">
              {slide.titleTop}
              <br />
              {slide.titleBefore}
              <strong>{slide.titleStrong}</strong>
              {slide.titleAfter}
            </h2>
            <p className="hero-desc">{slide.desc}</p>
            {slide.tab ? (
              <Link to={getProductsPath(slide.tab)} className="hero-button">
                {slide.button}
              </Link>
            ) : (
              <button type="button" className="hero-button" onClick={() => goToSection(slide.target)}>
                {slide.button}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* 양쪽 이전 / 다음 버튼 (휴대폰에서는 숨기고 손가락으로 민다) */}
      <button type="button" className="hero-arrow hero-arrow-prev" aria-label="이전 배너" onClick={goPrev}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" className="hero-arrow hero-arrow-next" aria-label="다음 배너" onClick={goNext}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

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
